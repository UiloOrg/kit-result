import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';

import UEmpty from '../src/UEmpty.vue';

describe('UEmpty', () => {
  it('渲染标题、说明与操作插槽', () => {
    const wrapper = mount(UEmpty, {
      props: { title: '暂无应用', description: '安装后可见' },
      slots: { action: '<button>浏览</button>' },
    });
    expect(wrapper.text()).toContain('暂无应用');
    expect(wrapper.text()).toContain('安装后可见');
    expect(wrapper.find('.u-empty__action button').exists()).toBe(true);
  });

  it('加载中展示加载指示', () => {
    const wrapper = mount(UEmpty, { props: { loading: true } });
    expect(wrapper.find('.u-empty__loading').exists()).toBe(true);
    expect(wrapper.find('.u-empty__icon').exists()).toBe(false);
  });

  it('图片失败时回退内置图标', async () => {
    const wrapper = mount(UEmpty, { props: { image: '/missing.png' } });
    expect(wrapper.find('.u-empty__image').exists()).toBe(true);
    await wrapper.find('.u-empty__image').trigger('error');
    expect(wrapper.find('.u-empty__image').exists()).toBe(false);
    expect(wrapper.find('.u-empty__icon').exists()).toBe(true);
  });

  it('actionText 与 onAction 渲染并回调', async () => {
    const onAction = vi.fn();
    const wrapper = mount(UEmpty, { props: { actionText: '刷新', onAction } });
    await wrapper.find('.u-empty__action-button').trigger('click');
    expect(onAction).toHaveBeenCalledOnce();
  });
});
