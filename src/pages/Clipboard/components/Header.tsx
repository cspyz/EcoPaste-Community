import { useDebounceFn, useMount } from "ahooks";
import { Button, Checkbox, type MenuProps, Select } from "antd";
import type { ChangeEvent, FC } from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSnapshot } from "valtio";
import {
  cleanMissingFileItems,
  clearClipboardItems,
  listClipboardSourceApps,
  pauseClipboardListen,
  resetClipboardWindowSize,
  resumeClipboardListen,
  setClipboardWindowPinned,
  setPasteStackConfig,
  showWindow,
} from "@/commands";
import AssetImage from "@/components/AssetImage";
import CustomIconButton from "@/components/CustomIconButton";
import Dropdown, {
  type AppDropdownProps,
  type DropdownMenuItems,
} from "@/components/Dropdown";
import KeyHint from "@/components/KeyHint";
import Popover from "@/components/Popover";
import Tooltip from "@/components/Tooltip";
import { TAURI_EVENT } from "@/constants/events";
import { WINDOW_LABEL } from "@/constants/windows";
import { useTauriListen } from "@/hooks/useTauriListen";
import { clipboardViewState } from "@/stores/clipboardView";
import { settingsState } from "@/stores/settings";
import type {
  ClipboardApp,
  ClipboardDateRange,
  ClipboardItemSort,
} from "@/types/clipboard";
import { cn } from "@/utils/cn";
import { getMessageApi } from "@/utils/feedback";
import { formatShortcutDisplay } from "@/utils/shortcut";
import SearchInput from "./SearchInput";

interface WindowVisibilityPayload {
  label: string;
  visible: boolean;
}

type HeaderMoreMenuKey =
  | "cleanMissing"
  | "clear"
  | "pasteStack"
  | "pause5m"
  | "pause15m"
  | "pauseIndefinite"
  | "preference"
  | "resetWindow"
  | "resumeListen"
  | "trash";

const HEADER_DROPDOWN_TRIGGER: AppDropdownProps["trigger"] = ["click"];
const PREFERENCE_SHORTCUT = formatShortcutDisplay("CmdOrCtrl+,", " ");
const DATE_RANGE_OPTIONS: ReadonlyArray<{
  labelKey: string;
  value: ClipboardDateRange | null;
}> = [
  { labelKey: "header.dateRangeAll", value: null },
  { labelKey: "header.dateRangeToday", value: "today" },
  { labelKey: "header.dateRange7d", value: "last7Days" },
  { labelKey: "header.dateRange30d", value: "last30Days" },
];
const SORT_OVERRIDE_OPTIONS: ReadonlyArray<{
  labelKey: string;
  value: ClipboardItemSort | null;
}> = [
  { labelKey: "header.sortDefault", value: null },
  { labelKey: "header.sortCreated", value: "createdAtDesc" },
  { labelKey: "header.sortUpdated", value: "updatedAtDesc" },
  { labelKey: "header.sortUseCount", value: "useCountDesc" },
];

/**
 * 剪贴板窗口顶部条：logo、搜索框（⌘F / Ctrl+F 聚焦）、筛选与排序、来源应用筛选、固定窗口与更多操作入口。
 */
const Header: FC = () => {
  const { t } = useTranslation("clipboard");
  const settings = useSnapshot(settingsState);
  const {
    dateRange,
    hasNoteOnly,
    searchResetToken,
    sortOverride,
    sourceAppId,
    viewMode,
  } = useSnapshot(clipboardViewState);
  const [pinned, setPinned] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [sourceApps, setSourceApps] = useState<ClipboardApp[]>([]);
  const [searchBlurToken, setSearchBlurToken] = useState(0);
  const [searchClearToken, setSearchClearToken] = useState(0);
  const [searchFocusToken, setSearchFocusToken] = useState(0);

  /**
   * 从 Rust 拉取已有历史记录实际关联的来源应用列表。
   */
  const loadSourceApps = async () => {
    try {
      const apps = await listClipboardSourceApps();
      setSourceApps(apps);

      if (
        clipboardViewState.sourceAppId &&
        !apps.some((app) => {
          return app.id === clipboardViewState.sourceAppId;
        })
      ) {
        clipboardViewState.sourceAppId = null;
      }
    } catch {
      // 错误提示与日志已由 commands 层统一收口。
    }
  };

  useMount(() => {
    void loadSourceApps();
  });

  useTauriListen(TAURI_EVENT.CLIPBOARD_UPDATED, () => {
    if (clipboardViewState.sourceAppId) {
      void loadSourceApps();
    }
  });

  /**
   * 统一处理偏好设置入口（按钮点击/快捷键）。
   */
  const handleOpenPreference = () => {
    return showWindow(WINDOW_LABEL.PREFERENCE);
  };

  /**
   * 清空剪贴板历史；确认、toast 与后端调用统一收口在命令包装内。
   */
  const handleClearClipboardItems = async () => {
    await clearClipboardItems();
  };

  /**
   * 更多操作菜单分发：暂停监听、粘贴栈、清理失效文件、重置窗口、偏好设置或清空历史。
   */
  const handleMoreMenuClick: MenuProps["onClick"] = async (info) => {
    const key = info.key as HeaderMoreMenuKey;

    switch (key) {
      case "pause5m":
        await pauseClipboardListen(5);
        return;
      case "pause15m":
        await pauseClipboardListen(15);
        return;
      case "pauseIndefinite":
        await pauseClipboardListen();
        return;
      case "resumeListen":
        await resumeClipboardListen();
        return;
      case "pasteStack":
        await setPasteStackConfig(true);
        return;
      case "cleanMissing": {
        const cleaned = await cleanMissingFileItems();
        if (cleaned > 0) {
          getMessageApi().success(
            t("header.cleanMissingDone", { count: cleaned }),
          );
        } else {
          getMessageApi().info(t("header.cleanMissingEmpty"));
        }
        return;
      }
      case "resetWindow":
        await resetClipboardWindowSize();
        return;
      case "trash":
        clipboardViewState.trashModalOpen = true;
        return;
      case "clear":
        await handleClearClipboardItems();
        return;
      case "preference":
        await handleOpenPreference();
        return;
    }
  };

  const handleToggleViewMode = () => {
    clipboardViewState.viewMode = viewMode === "grid" ? "list" : "grid";
  };

  /**
   * 切换剪贴板窗口固定态：Rust 侧立即生效（禁用全局键盘钩子/外部点击钩子），并同步共享状态。
   */
  const handleTogglePinned = async () => {
    const next = !pinned;

    await setClipboardWindowPinned(next);
    setPinned(next);
    clipboardViewState.windowPinned = next;
  };

  /**
   * 防抖写入共享 store：连续打字时仅保留最后一次值，下游 List 直接消费 store 触发查询。
   * 搜索框自身不受 store 控制（非受控），避免 IME composition 期回灌导致重复字符。
   */
  const { cancel: cancelKeywordChange, run: handleKeywordChange } =
    useDebounceFn(
      (event: ChangeEvent<HTMLInputElement>) => {
        clipboardViewState.keyword = event.target.value.trim();
      },
      { wait: 200 },
    );

  /**
   * 从搜索历史快速填入关键词时，跳过防抖立刻检索。
   */
  const handleSelectHistory = (keyword: string) => {
    cancelKeywordChange();
    clipboardViewState.keyword = keyword;
  };

  /**
   * 清空时间、仅含备注与临时排序过滤。
   */
  const handleResetAdvancedFilters = () => {
    clipboardViewState.dateRange = null;
    clipboardViewState.hasNoteOnly = false;
    clipboardViewState.sortOverride = null;
    clipboardViewState.sourceAppId = null;
  };

  /**
   * 递增 token 触发搜索框清空，同时同步查询状态回到完整列表。
   */
  const clearSearch = () => {
    cancelKeywordChange();
    clipboardViewState.keyword = "";

    setSearchClearToken((current) => {
      return current + 1;
    });
  };

  /**
   * 递增 token 让搜索框失焦，避免窗口重新打开时保留上一次 activeElement。
   */
  const blurSearch = () => {
    setSearchBlurToken((current) => {
      return current + 1;
    });
  };

  /**
   * 递增 token 触发搜索框在窗口完成显示后的下一帧聚焦。
   */
  const focusSearch = () => {
    setSearchFocusToken((current) => {
      return current + 1;
    });
  };

  /**
   * 剪贴板窗口显隐变化时执行搜索框偏好：下次显示时清空关键词，显示后按设置自动聚焦。
   */
  const handleWindowVisibility = (event: {
    payload: WindowVisibilityPayload;
  }) => {
    const { label, visible } = event.payload;
    if (label !== WINDOW_LABEL.CLIPBOARD) return;

    if (!visible) {
      blurSearch();

      if (settings.clipboard.search.clearOnHide) {
        clearSearch();
      }

      return;
    }

    if (settings.clipboard.search.clearOnHide) {
      clearSearch();
    }

    if (!settings.clipboard.search.defaultFocus) {
      blurSearch();

      return;
    }

    focusSearch();
  };

  useTauriListen<WindowVisibilityPayload>(
    TAURI_EVENT.WINDOW_VISIBILITY,
    handleWindowVisibility,
  );

  const handleFilterPopoverOpenChange = (open: boolean) => {
    setFilterOpen(open);
    if (open) {
      void loadSourceApps();
    }
  };

  const sourceAppOptions = [
    {
      label: (
        <span className="inline-flex items-center gap-1.5 text-xs">
          <i aria-hidden="true" className="i-lets-icons:widget text-xs!" />
          <span>{t("header.sourceAppAll")}</span>
        </span>
      ),
      value: "",
    },
    ...sourceApps.map((app) => {
      return {
        label: (
          <span className="inline-flex items-center gap-1.5 text-xs">
            {app.iconPath ? (
              <AssetImage
                alt={app.name}
                className="size-3.5"
                src={app.iconPath}
              />
            ) : (
              <i aria-hidden="true" className="i-lucide:app-window text-xs!" />
            )}
            <span className="truncate">{app.name}</span>
          </span>
        ),
        value: app.id,
      };
    }),
  ];

  const hasAdvancedFilter =
    dateRange !== null ||
    hasNoteOnly ||
    sortOverride !== null ||
    sourceAppId !== null;

  const filterPopoverContent = (
    <div className="flex w-60 flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <span className="font-medium text-ant-secondary text-xs">
          {t("header.sourceAppFilter")}
        </span>
        <Select
          onChange={(val) => {
            clipboardViewState.sourceAppId = val ? val : null;
          }}
          options={sourceAppOptions}
          size="small"
          value={sourceAppId ?? ""}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="font-medium text-ant-secondary text-xs">
          {t("header.dateRangeLabel")}
        </span>
        <div className="flex flex-wrap gap-1">
          {DATE_RANGE_OPTIONS.map((option) => {
            const active = dateRange === option.value;
            return (
              <button
                className={cn(
                  "cursor-pointer rounded-1 border px-2 py-0.5 text-xs transition-colors",
                  active
                    ? "border-ant-primary bg-ant-primary text-ant-light-solid"
                    : "border-ant-border-secondary bg-ant-fill-quaternary text-ant-text hover:border-ant-primary",
                )}
                key={option.value ?? "all"}
                onClick={() => {
                  clipboardViewState.dateRange = option.value;
                }}
                type="button"
              >
                {t(option.labelKey)}
              </button>
            );
          })}
        </div>
      </div>

      <Checkbox
        checked={hasNoteOnly}
        onChange={(event) => {
          clipboardViewState.hasNoteOnly = event.target.checked;
        }}
      >
        <span className="text-xs">{t("header.hasNoteOnly")}</span>
      </Checkbox>

      <div className="flex flex-col gap-1.5">
        <span className="font-medium text-ant-secondary text-xs">
          {t("header.sortOrderLabel")}
        </span>
        <div className="flex flex-wrap gap-1">
          {SORT_OVERRIDE_OPTIONS.map((option) => {
            const active = sortOverride === option.value;
            return (
              <button
                className={cn(
                  "cursor-pointer rounded-1 border px-2 py-0.5 text-xs transition-colors",
                  active
                    ? "border-ant-primary bg-ant-primary text-ant-light-solid"
                    : "border-ant-border-secondary bg-ant-fill-quaternary text-ant-text hover:border-ant-primary",
                )}
                key={option.value ?? "default"}
                onClick={() => {
                  clipboardViewState.sortOverride = option.value;
                }}
                type="button"
              >
                {t(option.labelKey)}
              </button>
            );
          })}
        </div>
      </div>

      {hasAdvancedFilter ? (
        <Button onClick={handleResetAdvancedFilters} size="small" type="link">
          {t("header.resetFilters")}
        </Button>
      ) : null}
    </div>
  );

  const moreMenuItems: DropdownMenuItems = [
    {
      children: [
        {
          icon: "i-lucide:clock-5",
          key: "pause5m",
          label: t("header.pauseListen5m"),
        },
        {
          icon: "i-lucide:clock-3",
          key: "pause15m",
          label: t("header.pauseListen15m"),
        },
        {
          icon: "i-lucide:pause",
          key: "pauseIndefinite",
          label: t("header.pauseListenIndefinite"),
        },
        {
          icon: "i-lucide:play",
          key: "resumeListen",
          label: t("header.resumeListen"),
        },
      ],
      icon: "i-lucide:pause-circle",
      key: "pauseListenGroup",
      label: t("header.pauseListenMenu"),
    },
    {
      icon: "i-lucide:layers",
      key: "pasteStack",
      label: t("header.enablePasteStack"),
    },
    {
      icon: "i-lucide:file-x",
      key: "cleanMissing",
      label: t("header.cleanMissingFiles"),
    },
    {
      icon: "i-lucide:maximize-2",
      key: "resetWindow",
      label: t("header.resetWindowSize"),
    },
    {
      icon: "i-lucide:archive",
      key: "trash",
      label: t("header.trash"),
    },
    { type: "divider" },
    {
      extra: PREFERENCE_SHORTCUT,
      icon: "i-lucide:settings",
      key: "preference",
      label: t("header.openPreference"),
    },
    {
      danger: true,
      icon: "i-lucide:trash-2",
      key: "clear",
      label: t("header.clearRecords"),
    },
  ];

  return (
    <div
      className="flex items-center gap-1.5 px-2.5 pt-2.5 pb-1.5"
      data-tauri-drag-region
    >
      <div className="min-w-0 flex-1">
        <SearchInput
          allowClear
          blurToken={searchBlurToken}
          className="w-full"
          clearToken={searchClearToken + searchResetToken}
          focusToken={searchFocusToken}
          onChange={handleKeywordChange}
          onSelectHistory={handleSelectHistory}
          placeholder={t("header.searchPlaceholder")}
          size="small"
        />
      </div>

      <Tooltip
        title={t(
          viewMode === "grid"
            ? "groups.switchToListView"
            : "groups.switchToGridView",
        )}
      >
        <CustomIconButton
          aria-label={t(
            viewMode === "grid"
              ? "groups.switchToListView"
              : "groups.switchToGridView",
          )}
          icon={
            <i
              aria-hidden="true"
              className={cn("text-sm!", {
                "i-lucide:layout-grid": viewMode !== "grid",
                "i-lucide:list": viewMode === "grid",
              })}
            />
          }
          onClick={handleToggleViewMode}
          size="small"
          type={viewMode === "grid" ? "primary" : "text"}
        />
      </Tooltip>

      <Popover
        content={filterPopoverContent}
        onOpenChange={handleFilterPopoverOpenChange}
        open={filterOpen}
        placement="bottomRight"
        tooltip={t("header.advancedFilter")}
        trigger="click"
      >
        <CustomIconButton
          aria-label={t("header.advancedFilter")}
          icon={
            <i
              aria-hidden="true"
              className="i-lucide:sliders-horizontal text-sm!"
            />
          }
          size="small"
          type={hasAdvancedFilter ? "primary" : "text"}
        />
      </Popover>

      <Tooltip title={t(pinned ? "header.unpin" : "header.pin")}>
        <CustomIconButton
          icon={
            <KeyHint
              hintKey="P"
              iconName="i-lets-icons:pin"
              onKeyPress={handleTogglePinned}
            />
          }
          onClick={handleTogglePinned}
          size="small"
          type={pinned ? "primary" : "text"}
        />
      </Tooltip>

      <Dropdown
        menu={{ items: moreMenuItems, onClick: handleMoreMenuClick }}
        tooltip={t("header.moreActions")}
        trigger={HEADER_DROPDOWN_TRIGGER}
      >
        <CustomIconButton
          icon={
            <KeyHint
              hintKey=","
              iconName="i-lets-icons:meatballs-menu"
              onKeyPress={handleOpenPreference}
            />
          }
          size="small"
          type="text"
        />
      </Dropdown>
    </div>
  );
};

export default Header;
