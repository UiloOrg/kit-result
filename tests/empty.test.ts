import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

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
});
