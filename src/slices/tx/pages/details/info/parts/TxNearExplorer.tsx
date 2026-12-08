// SPDX-License-Identifier: LicenseRef-Blockscout

import { Text } from '@chakra-ui/react';
import React from 'react';

import config from 'src/config';
import * as EntityBase from 'src/shared/entities/components';

const explorerLink = (hash: string): string => {
  const target = config.chain.nearNetwork === 'mainnet' ? '' : 'testnet.';

  return `https://${ target }nearblocks.io/txns/${ hash }`;
};

interface Props {
  hash: string;
  isLink?: boolean;
}

const TxNearExplorer = ({ hash, isLink = false }: Props) => {
  return (
    <EntityBase.Container>
      { isLink ? (
        <EntityBase.Link
          href={ explorerLink(hash) }
          external
        >
          { hash }
        </EntityBase.Link>
      ) : (
        <Text>
          { hash }
        </Text>
      ) }
      <EntityBase.Copy
        text={ hash }
      />
    </EntityBase.Container>
  );
};

export default TxNearExplorer;
