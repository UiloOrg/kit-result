import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { UResult } from '../src';

describe('UResult', () => {
  it('渲染标题、说明与自动操作按钮并抛出 action', async () => {
    const wrapper = mount(UResult, {
      props: {
        title: '暂无应用',
        description: '安装后可见',
        actionText: '刷新',
      },
    });
    expect(wrapper.text()).toContain('暂无应用');
    expect(wrapper.text()).toContain('安装后可见');
    await wrapper.find('.u-result__action-button').trigger('click');
    expect(wrapper.emitted('action')).toHaveLength(1);
  });

  it('默认使用空状态，静态展示无 live region', () => {
    const wrapper = mount(UResult, { props: { title: '空' } });
    expect(wrapper.classes()).toContain('u-result--empty');
    expect(wrapper.attributes('role')).toBeUndefined();
    expect(wrapper.attributes('aria-live')).toBeUndefined();
    expect(wrapper.find('.u-result__icon--empty').exists()).toBe(true);
  });

  it('错误态使用 alert 语义并支持重试按钮', async () => {
    const wrapper = mount(UResult, {
      props: { status: 'error', title: '失败', actionText: '重试' },
    });
    expect(wrapper.attributes('role')).toBe('alert');
    expect(wrapper.attributes('aria-live')).toBe('assertive');
    expect(wrapper.attributes('aria-atomic')).toBe('true');
    expect(wrapper.find('.u-result__action-button--primary').exists()).toBe(true);
    await wrapper.find('.u-result__action-button').trigger('click');
    expect(wrapper.emitted('action')).toHaveLength(1);
  });

  it('成功态使用 status 语义且不抢断播报', () => {
    const wrapper = mount(UResult, { props: { status: 'success', title: '完成' } });
    expect(wrapper.classes()).toContain('u-result--success');
    expect(wrapper.attributes('role')).toBe('status');
    expect(wrapper.attributes('aria-live')).toBe('polite');
    expect(wrapper.attributes('aria-atomic')).toBeUndefined();
    expect(wrapper.find('.u-result__icon--success').exists()).toBe(true);
  });

  it('信息与警告态使用 status 语义和对应图标', () => {
    const info = mount(UResult, { props: { status: 'info', title: '提示' } });
    expect(info.classes()).toContain('u-result--info');
    expect(info.attributes('role')).toBe('status');
    expect(info.find('.u-result__icon--info').exists()).toBe(true);

    const warning = mount(UResult, { props: { status: 'warning', title: '注意' } });
    expect(warning.classes()).toContain('u-result--warning');
    expect(warning.attributes('role')).toBe('status');
    expect(warning.find('.u-result__icon--warning').exists()).toBe(true);
  });

  it('加载态展示指示器并标记 busy，忽略图片', () => {
    const wrapper = mount(UResult, {
      props: { status: 'loading', image: '/loading.svg', description: '加载中' },
    });
    expect(wrapper.find('.u-result__spinner').exists()).toBe(true);
    expect(wrapper.find('.u-result__image').exists()).toBe(false);
    expect(wrapper.attributes('role')).toBe('status');
    expect(wrapper.attributes('aria-busy')).toBe('true');
  });

  it('图片失败时回退状态图标', async () => {
    const wrapper = mount(UResult, { props: { image: '/missing.png' } });
    expect(wrapper.find('.u-result__image').exists()).toBe(true);
    await wrapper.find('.u-result__image').trigger('error');
    expect(wrapper.find('.u-result__image').exists()).toBe(false);
    expect(wrapper.find('.u-result__icon--empty').exists()).toBe(true);
  });

  it('切换图片后清除加载失败状态', async () => {
    const wrapper = mount(UResult, { props: { image: '/a.png' } });
    await wrapper.find('.u-result__image').trigger('error');
    expect(wrapper.find('.u-result__image').exists()).toBe(false);
    await wrapper.setProps({ image: '/b.png' });
    expect(wrapper.find('.u-result__image').exists()).toBe(true);
    expect(wrapper.find('.u-result__image').attributes('src')).toBe('/b.png');
  });

  it('icon 插槽优先于图片与默认图标', () => {
    const wrapper = mount(UResult, {
      props: { image: '/custom.svg' },
      slots: { icon: '<span class="custom-icon">!</span>' },
    });
    expect(wrapper.find('.custom-icon').exists()).toBe(true);
    expect(wrapper.find('.u-result__image').exists()).toBe(false);
    expect(wrapper.find('.u-result__icon').exists()).toBe(false);
  });

  it('showIcon=false 隐藏默认图标', () => {
    const wrapper = mount(UResult, { props: { showIcon: false, title: '空' } });
    expect(wrapper.find('.u-result__icon').exists()).toBe(false);
    expect(wrapper.find('.u-result__spinner').exists()).toBe(false);
  });

  it('action 插槽替代自动按钮', () => {
    const wrapper = mount(UResult, {
      props: { actionText: '自动' },
      slots: { action: '<button class="custom-action">自定义</button>' },
    });
    expect(wrapper.find('.custom-action').exists()).toBe(true);
    expect(wrapper.find('.u-result__action-button').exists()).toBe(false);
  });

  it('default 插槽渲染在说明之后', () => {
    const wrapper = mount(UResult, {
      props: { description: '说明' },
      slots: { default: '<span class="extra">补充</span>' },
    });
    expect(wrapper.find('.u-result__body .extra').exists()).toBe(true);
  });

  it('支持危险操作变体与尺寸', () => {
    const wrapper = mount(UResult, {
      props: { status: 'error', actionText: '删除', actionVariant: 'danger', size: 'lg' },
    });
    expect(wrapper.classes()).toContain('u-result--lg');
    expect(wrapper.find('.u-result__action-button--danger').exists()).toBe(true);
  });
});
