import type {
  Props as UResultProps,
  Emits as UResultEmits,
  Slots as UResultSlots,
} from './UResult.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UResult?: UiloComponentDefault<UResultProps, UResultEmits, UResultSlots>;
  }
}
