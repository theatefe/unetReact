import createCache from '@emotion/cache';
import ltrPlugin from 'stylis-plugin-rtl';
import { prefixer } from 'stylis';

export const ltrCache = createCache({
  key: 'muiltr',
  stylisPlugins: [prefixer, ltrPlugin],
});
