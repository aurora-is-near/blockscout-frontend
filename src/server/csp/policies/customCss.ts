// SPDX-License-Identifier: LicenseRef-Blockscout

import type CspDev from 'csp-dev';

import config from 'src/config';

export function customCss(): CspDev.DirectiveDescriptor {
  if (!config.misc.customCss.url) {
    return {};
  }

  try {
    const url = new URL(config.misc.customCss.url);
    const origin = `${ url.protocol }//${ url.hostname }${ url.port ? `:${ url.port }` : '' }`;

    return {
      'style-src': [
        origin,
      ],
    };
  } catch {
    return {};
  }
}
