/** 空状态属性。 */
export interface Props {
  /**
   * 标题。
   * @default ''
   */
  title?: string;
  /** 说明文本。 */
  description?: string;
  /**
   * 尺寸。
   * @default 'md'
   */
  size?: 'sm' | 'md';
  /**
   * 是否加载中。
   * @default false
   */
  loading?: boolean;
  /** 图片地址；加载失败时回退内置图标。 */
  image?: string;
  /** 操作按钮文案。 */
  actionText?: string;
  /** 操作按钮点击回调。 */
  onAction?: () => void;
}

/** 空状态插槽。 */
export interface Slots {
  /** 操作区域。 */
  action: () => unknown;
}
