import { AriaAttributes } from 'react';

declare module '*.module.scss';

declare module '*.svg' {
  const content: any;
  export default content;
}

declare module '*.png' {
  const content: any;
  export default content;
}

declare global {
  namespace React {
    interface HTMLAttribute<T> extends AriaAttributes, DOMAttributes<T> {
      'tooltip'?: string;
      'tooltip-right'?: string;
      'tooltip-bottom'?: string;
      'tooltip-left'?: string;
    }
  }
}
