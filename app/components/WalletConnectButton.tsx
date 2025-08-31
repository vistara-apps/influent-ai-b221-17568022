'use client'

import { ConnectWallet } from '@coinbase/onchainkit/wallet'
import { Name } from '@coinbase/onchainkit/identity'

export function WalletConnectButton() {
  return (
    <ConnectWallet className="btn-primary">
      <Name className="text-inherit" />
    </ConnectWallet>
  )
}
