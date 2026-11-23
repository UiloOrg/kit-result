/** 结果状态。
 * @en Result status. */
export type ResultStatus = 'empty' | 'error' | 'success' | 'loading';

/** 结果组件尺寸。
 * @en Result size. */
export type ResultSize = 'sm' | 'md' | 'lg';

/** 操作按钮视觉变体。
 * @en Action visual variant. */
export type ResultActionVariant = 'primary' | 'secondary' | 'danger';

/** 结果组件属性。
 * @en Result props. */
export interface Props {
  /**
   * 状态；决定默认图标、颜色与无障碍语义。
   * @default 'empty'
   * @en Status; controls the default visual and accessibility semantics.
   */
  status?: ResultStatus;
  /** 标题。
   * @en Title. */
  title?: string;
  /** 说明文本。
   * @en Description. */
  description?: string;
  /**
   * 尺寸。
   * @default 'md'
   * @en Size.
   */
  size?: ResultSize;
  /** 自定义图片地址；加载失败时回退状态图标。
   * @en Custom image URL; falls back to the status icon when loading fails. */
  image?: string;
  /** 自定义图片替代文本。
   * @en Alternative text for the custom image. */
  imageAlt?: string;
  /**
   * 是否显示状态图标；`loading` 状态始终显示加载指示器。
   * @default true
   * @en Whether to show the status icon; the loading indicator always renders for `loading`.
   */
  showIcon?: boolean;
  /** 操作按钮文案；为空时不显示自动按钮。
   * @en Action label; empty hides the automatic button. */
  actionText?: string;
  /** 操作按钮视觉变体；默认按状态推导。
   * @en Action visual variant; derived from the status by default. */
  actionVariant?: ResultActionVariant;
}

/** 结果组件事件。
 * @en Result events. */
export interface Emits {
  /** 点击自动操作按钮时触发。
   * @en Emitted when the automatic action button is clicked. */
  action: [];
}

/** 结果组件插槽。
 * @en Result slots. */
export interface Slots {
  /** 自定义状态视觉，优先于图片与默认图标。
   * @en Custom status visual; takes precedence over image and the default icon. */
  icon: () => unknown;
  /** 说明与操作区之间的补充内容。
   * @en Extra content between the description and the action. */
  default: () => unknown;
  /** 自定义操作区，优先于自动按钮。
   * @en Custom action area; takes precedence over the automatic button. */
  action: () => unknown;
}
