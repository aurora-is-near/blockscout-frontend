// SPDX-License-Identifier: LicenseRef-Blockscout

import type { schemas } from '@blockscout/api-types';

export type AuroraTxFields = {
  near_receipt_hash?: string | null;
  near_transaction_hash?: string | null;
  error?: string | null;
};

export type AuroraTransaction = schemas['Transaction'] & AuroraTxFields;
export type AuroraTransactionResponse = schemas['TransactionResponse'] & AuroraTxFields;
