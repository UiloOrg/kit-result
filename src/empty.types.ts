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
}

/** 空状态插槽。 */
export interface Slots {
  /** 操作区域。 */
  action: () => unknown;
}
