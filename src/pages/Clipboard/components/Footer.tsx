import { useMount } from "ahooks";
import { Badge, Checkbox, type MenuProps } from "antd";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSnapshot } from "valtio";
import { countTrashedClipboardItems, listClipboardGroups } from "@/commands";
import ClipboardGroupIcon from "@/components/ClipboardGroupIcon";
import CustomIconButton from "@/components/CustomIconButton";
import Dropdown, {
  type AppDropdownProps,
  type DropdownMenuItems,
} from "@/components/Dropdown";
import KeyHint from "@/components/KeyHint";
import Popover from "@/components/Popover";
import Tooltip from "@/components/Tooltip";
import { TAURI_EVENT } from "@/constants/events";
import { useTauriListen } from "@/hooks/useTauriListen";
import {
  clipboardSelectionState,
  enterSelectionMode,
  exitSelectionMode,
  triggerClipboardBatchAddToPasteStack,
  triggerClipboardBatchDelete,
  triggerClipboardBatchDiffTexts,
  triggerClipboardBatchExportTexts,
  triggerClipboardBatchMergeText,
  triggerClipboardBatchMoveToGroup,
  triggerClipboardBatchSaveToLocal,
  triggerClipboardBatchStitchImages,
  triggerClipboardBatchToggleFavorite,
  triggerClipboardToggleSelectAll,
} from "@/stores/clipboardSelection";
import { clipboardStatsState } from "@/stores/clipboardStats";
import {
  clipboardViewState,
  UNGROUPED_FILTER_ID,
} from "@/stores/clipboardView";
import { settingsState, updateSettings } from "@/stores/settings";
import type {
  ClipboardGroupRecord,
  ImageCropMode,
  StitchDirection,
  TextExportFormat,
} from "@/types/clipboard";
import { cn } from "@/utils/cn";
import ShortcutList from "./ShortcutList";

const BATCH_GROUP_MENU_TRIGGER: AppDropdownProps["trigger"] = ["click"];

/**
 * 剪贴板窗口底部条：正常态展示总条数、多选开关与快捷键提示；多选态切换为全选及批量操作栏。
 */
const Footer = () => {
  const { t } = useTranslation(["clipboard", "common"]);
  const { total } = useSnapshot(clipboardStatsState);
  const selection = useSnapshot(clipboardSelectionState);
  const settings = useSnapshot(settingsState);
  const pastePlain = settings.clipboard.content.pastePlain;

  // Popover 打开时强制收起 Tooltip，避免两层浮层叠加遮挡。
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [customGroups, setCustomGroups] = useState<ClipboardGroupRecord[]>([]);
  const [trashCount, setTrashCount] = useState(0);

  const loadGroups = async () => {
    try {
      const groups = await listClipboardGroups();
      setCustomGroups(groups);
    } catch {
      // 错误提示与日志已由 commands 层统一处理。
    }
  };

  const loadTrashCount = async () => {
    try {
      const next = await countTrashedClipboardItems();
      setTrashCount(next);
    } catch {
      // 错误提示与日志已由 commands 层统一收口。
    }
  };

  useMount(() => {
    void loadGroups();
    void loadTrashCount();
  });

  useTauriListen(TAURI_EVENT.CLIPBOARD_GROUPS_UPDATED, () => {
    void loadGroups();
    void loadTrashCount();
  });

  useTauriListen(TAURI_EVENT.CLIPBOARD_UPDATED, () => {
    void loadTrashCount();
  });

  const visibleCustomGroups = customGroups.filter((record) => {
    return !record.isHidden;
  });

  const totalCount = total ?? 0;
  const selectedEntries = Object.values(selection.selectedMap);
  const selectedCount = selectedEntries.length;
  const allSelected = totalCount > 0 && selectedCount >= totalCount;
  const someSelected = selectedCount > 0 && selectedCount < totalCount;
  const isBusy = selection.busyAction !== null;
  const selectedTextCount = selectedEntries.filter((entry) => {
    return entry.kind === "text" && !entry.isSensitive;
  }).length;
  const selectedImageCount = selectedEntries.filter((entry) => {
    return entry.isImage;
  }).length;

  const handleShortcutKeyPress = () => {
    setPopoverOpen((prev) => {
      return !prev;
    });
  };

  const handleEnterSelection = () => {
    setPopoverOpen(false);
    enterSelectionMode();
  };

  const handleCancelSelection = () => {
    exitSelectionMode();
  };

  const handleToggleSelectAll = () => {
    void triggerClipboardToggleSelectAll();
  };

  const handleBatchMoveMenuOpenChange = (open: boolean) => {
    if (!open) return;

    void loadGroups();
  };

  const handleBatchMoveMenuClick: MenuProps["onClick"] = (info) => {
    if (info.key === UNGROUPED_FILTER_ID) {
      void triggerClipboardBatchMoveToGroup(null, t("groups.ungrouped"));
      return;
    }

    const target = visibleCustomGroups.find((record) => {
      return record.id === info.key;
    });
    if (!target) return;

    void triggerClipboardBatchMoveToGroup(target.id, target.name);
  };

  const handleBatchSaveToLocal = () => {
    void triggerClipboardBatchSaveToLocal();
  };

  const handleBatchToggleFavorite = () => {
    void triggerClipboardBatchToggleFavorite(!allSelectedFavorited);
  };

  const handleBatchDelete = () => {
    void triggerClipboardBatchDelete();
  };

  const handleBatchMergeCopy = () => {
    void triggerClipboardBatchMergeText(false);
  };

  const handleBatchMergePaste = () => {
    void triggerClipboardBatchMergeText(true);
  };

  const allSelectedFavorited =
    selectedCount > 0 &&
    selectedEntries.every((entry) => {
      return entry.isFavorite;
    });

  const handleBatchAddToPasteStack = () => {
    void triggerClipboardBatchAddToPasteStack();
  };

  const handleBatchDiffTexts = () => {
    void triggerClipboardBatchDiffTexts();
  };

  const handleExportTextMenuClick: MenuProps["onClick"] = (info) => {
    void triggerClipboardBatchExportTexts(info.key as TextExportFormat);
  };

  const handleStitchMenuClick: MenuProps["onClick"] = (info) => {
    const [direction, mode] = info.key.split(":") as [
      StitchDirection,
      ImageCropMode,
    ];
    void triggerClipboardBatchStitchImages(direction, mode);
  };

  const handleTogglePastePlain = () => {
    void updateSettings({
      clipboard: {
        content: {
          pastePlain: !pastePlain,
        },
      },
    });
  };

  const handleOpenTrash = () => {
    setPopoverOpen(false);
    clipboardViewState.trashModalOpen = true;
  };

  if (selection.active) {
    const moveGroupMenuItems: DropdownMenuItems = visibleCustomGroups.map(
      (record) => {
        return {
          icon: <ClipboardGroupIcon icon={record.icon} inheritColor />,
          key: record.id,
          label: record.name,
        };
      },
    );
    if (customGroups.length > 0) {
      if (visibleCustomGroups.length > 0) {
        moveGroupMenuItems.push({ type: "divider" });
      }
      moveGroupMenuItems.push({
        icon: "i-lucide:folder-minus",
        key: UNGROUPED_FILTER_ID,
        label: t("selection.removeFromGroup"),
      });
    }

    const moveGroupTooltip =
      customGroups.length === 0
        ? t("selection.noCustomGroups")
        : t("selection.moveToGroup");
    const favoriteTooltip = t(
      allSelectedFavorited
        ? "selection.unfavoriteSelected"
        : "selection.favoriteSelected",
    );

    return (
      <div className="flex items-center justify-between gap-2 border-ant-border-secondary border-t px-3 py-1">
        <div className="flex min-w-0 items-center gap-1.5">
          <Checkbox
            checked={allSelected}
            disabled={totalCount === 0 || isBusy}
            indeterminate={someSelected}
            onChange={handleToggleSelectAll}
          >
            <span className="text-xs">{t("selection.selectAll")}</span>
          </Checkbox>

          <span className="truncate text-ant-secondary text-xs tabular-nums">
            {t("selection.selectedCount", { count: selectedCount })}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-0.5">
          <Dropdown
            disabled={
              selectedCount === 0 || isBusy || customGroups.length === 0
            }
            menu={{
              className: "max-h-56 overflow-y-auto",
              items: moveGroupMenuItems,
              onClick: handleBatchMoveMenuClick,
            }}
            onOpenChange={handleBatchMoveMenuOpenChange}
            placement="topRight"
            tooltip={moveGroupTooltip}
            trigger={BATCH_GROUP_MENU_TRIGGER}
          >
            <CustomIconButton
              aria-label={moveGroupTooltip}
              disabled={
                selectedCount === 0 || isBusy || customGroups.length === 0
              }
              icon={
                <i
                  aria-hidden="true"
                  className="i-lucide:folder-input text-sm!"
                />
              }
              loading={selection.busyAction === "move"}
              size="small"
              type="text"
            />
          </Dropdown>

          <Tooltip title={t("selection.saveToLocal")}>
            <CustomIconButton
              aria-label={t("selection.saveToLocal")}
              disabled={selectedCount === 0 || isBusy}
              icon={
                <i aria-hidden="true" className="i-lucide:download text-sm!" />
              }
              loading={selection.busyAction === "export"}
              onClick={handleBatchSaveToLocal}
              size="small"
              type="text"
            />
          </Tooltip>

          <Tooltip title={favoriteTooltip}>
            <CustomIconButton
              aria-label={favoriteTooltip}
              disabled={selectedCount === 0 || isBusy}
              icon={
                <i
                  aria-hidden="true"
                  className={cn("i-lucide:star text-sm!", {
                    "text-ant-warning!": allSelectedFavorited,
                  })}
                />
              }
              loading={selection.busyAction === "favorite"}
              onClick={handleBatchToggleFavorite}
              size="small"
              type="text"
            />
          </Tooltip>

          <Tooltip title={t("selection.mergeCopy")}>
            <CustomIconButton
              aria-label={t("selection.mergeCopy")}
              disabled={selectedCount === 0 || isBusy}
              icon={
                <i aria-hidden="true" className="i-lucide:copy-plus text-sm!" />
              }
              loading={selection.busyAction === "merge"}
              onClick={handleBatchMergeCopy}
              size="small"
              type="text"
            />
          </Tooltip>

          <Tooltip title={t("selection.mergePaste")}>
            <CustomIconButton
              aria-label={t("selection.mergePaste")}
              disabled={selectedCount === 0 || isBusy}
              icon={
                <i
                  aria-hidden="true"
                  className="i-lucide:clipboard-paste text-sm!"
                />
              }
              loading={selection.busyAction === "merge"}
              onClick={handleBatchMergePaste}
              size="small"
              type="text"
            />
          </Tooltip>

          {selectedTextCount === 2 ? (
            <Tooltip title={t("selection.diffTexts")}>
              <CustomIconButton
                aria-label={t("selection.diffTexts")}
                disabled={isBusy}
                icon={
                  <i
                    aria-hidden="true"
                    className="i-lucide:git-compare text-sm!"
                  />
                }
                loading={selection.busyAction === "diff"}
                onClick={handleBatchDiffTexts}
                size="small"
                type="text"
              />
            </Tooltip>
          ) : null}

          {selectedTextCount >= 1 ? (
            <Dropdown
              disabled={isBusy}
              menu={{
                items: [
                  {
                    icon: "i-lucide:file-code",
                    key: "markdown",
                    label: t("selection.exportTextsMd"),
                  },
                  {
                    icon: "i-lucide:file-text",
                    key: "plainText",
                    label: t("selection.exportTextsTxt"),
                  },
                ],
                onClick: handleExportTextMenuClick,
              }}
              placement="topRight"
              tooltip={t("selection.exportTexts")}
              trigger={BATCH_GROUP_MENU_TRIGGER}
            >
              <CustomIconButton
                aria-label={t("selection.exportTexts")}
                disabled={isBusy}
                icon={
                  <i
                    aria-hidden="true"
                    className="i-lucide:file-output text-sm!"
                  />
                }
                loading={selection.busyAction === "exportTexts"}
                size="small"
                type="text"
              />
            </Dropdown>
          ) : null}

          {selectedImageCount >= 2 ? (
            <Dropdown
              disabled={isBusy}
              menu={{
                items: [
                  {
                    icon: "i-lucide:arrow-down-up",
                    key: "vertical:copy",
                    label: t("selection.stitchVerticalCopy"),
                  },
                  {
                    icon: "i-lucide:image-plus",
                    key: "vertical:saveAsNew",
                    label: t("selection.stitchVerticalSave"),
                  },
                  {
                    icon: "i-lucide:download",
                    key: "vertical:exportFile",
                    label: t("selection.stitchVerticalExport"),
                  },
                  { type: "divider" },
                  {
                    icon: "i-lucide:arrow-left-right",
                    key: "horizontal:copy",
                    label: t("selection.stitchHorizontalCopy"),
                  },
                  {
                    icon: "i-lucide:image-plus",
                    key: "horizontal:saveAsNew",
                    label: t("selection.stitchHorizontalSave"),
                  },
                  {
                    icon: "i-lucide:download",
                    key: "horizontal:exportFile",
                    label: t("selection.stitchHorizontalExport"),
                  },
                ],
                onClick: handleStitchMenuClick,
              }}
              placement="topRight"
              tooltip={t("selection.stitchImages")}
              trigger={BATCH_GROUP_MENU_TRIGGER}
            >
              <CustomIconButton
                aria-label={t("selection.stitchImages")}
                disabled={isBusy}
                icon={
                  <i aria-hidden="true" className="i-lucide:combine text-sm!" />
                }
                loading={selection.busyAction === "stitch"}
                size="small"
                type="text"
              />
            </Dropdown>
          ) : null}

          <Tooltip title={t("selection.addToPasteStack")}>
            <CustomIconButton
              aria-label={t("selection.addToPasteStack")}
              disabled={selectedCount === 0 || isBusy}
              icon={
                <i aria-hidden="true" className="i-lucide:layers text-sm!" />
              }
              loading={selection.busyAction === "pasteStack"}
              onClick={handleBatchAddToPasteStack}
              size="small"
              type="text"
            />
          </Tooltip>

          <Tooltip title={t("common:actions.delete")}>
            <CustomIconButton
              aria-label={t("common:actions.delete")}
              danger
              disabled={selectedCount === 0 || isBusy}
              icon={
                <i aria-hidden="true" className="i-lucide:trash-2 text-sm!" />
              }
              loading={selection.busyAction === "delete"}
              onClick={handleBatchDelete}
              size="small"
              type="primary"
            />
          </Tooltip>

          <Tooltip title={t("selection.exit")}>
            <CustomIconButton
              aria-label={t("selection.exit")}
              disabled={isBusy}
              icon={<i aria-hidden="true" className="i-lucide:x text-sm!" />}
              onClick={handleCancelSelection}
              size="small"
              type="text"
            />
          </Tooltip>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between px-3 py-1">
      <span className="text-ant-tertiary text-xs">
        {t("footer.total", { count: totalCount })}
      </span>

      <div className="flex items-center gap-1">
        <Tooltip
          title={t(pastePlain ? "footer.pastePlainOn" : "footer.pastePlainOff")}
        >
          <CustomIconButton
            aria-label={t(
              pastePlain ? "footer.pastePlainOn" : "footer.pastePlainOff",
            )}
            icon={
              <i
                aria-hidden="true"
                className={cn(
                  "i-lucide:clipboard-type text-sm!",
                  pastePlain && "text-ant-primary!",
                )}
              />
            }
            onClick={handleTogglePastePlain}
            size="small"
            type={pastePlain ? "primary" : "text"}
          />
        </Tooltip>

        <Tooltip title={t("footer.trash")}>
          <Badge
            count={trashCount}
            offset={[-2, 2]}
            overflowCount={99}
            size="small"
          >
            <CustomIconButton
              aria-label={t("footer.trash")}
              icon={
                <i aria-hidden="true" className="i-lucide:archive text-sm!" />
              }
              onClick={handleOpenTrash}
              size="small"
              type="text"
            />
          </Badge>
        </Tooltip>

        {totalCount > 0 ? (
          <Tooltip title={t("footer.multiSelect")}>
            <CustomIconButton
              aria-label={t("footer.multiSelect")}
              icon={
                <i
                  aria-hidden="true"
                  className="i-lucide:list-checks text-sm!"
                />
              }
              onClick={handleEnterSelection}
              size="small"
              type="text"
            />
          </Tooltip>
        ) : null}

        <Popover
          content={<ShortcutList />}
          onOpenChange={setPopoverOpen}
          open={popoverOpen}
          title={t("footer.shortcuts")}
          tooltip={t("footer.shortcuts")}
          trigger="click"
        >
          <CustomIconButton
            icon={
              <KeyHint
                hintKey="K"
                iconName="i-lucide:keyboard"
                onKeyPress={handleShortcutKeyPress}
              />
            }
            size="small"
            type="text"
          />
        </Popover>
      </div>
    </div>
  );
};

export default Footer;
