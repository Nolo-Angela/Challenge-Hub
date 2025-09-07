"use client";

import { Wallet, ConnectWallet, WalletDropdown, WalletDropdownDisconnect } from "@coinbase/onchainkit/wallet";
import { Name, Identity, Avatar, Address, EthBalance } from "@coinbase/onchainkit/identity";
import { Button } from "./DemoComponents";

type HeaderProps = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

export function Header({ activeTab, setActiveTab }: HeaderProps) {
  return (
    <header className="flex justify-between items-center mb-3 h-11">
      <div className="flex items-center space-x-2">
        <h1 className="text-xl font-bold">ChallengeHub</h1>
      </div>
      <div className="flex items-center space-x-4">
        <Button variant={activeTab === 'feed' ? 'primary' : 'ghost'} onClick={() => setActiveTab('feed')}>Feed</Button>
        <Button variant={activeTab === 'leaderboard' ? 'primary' : 'ghost'} onClick={() => setActiveTab('leaderboard')}>Leaderboard</Button>
        <Button variant={activeTab === 'profile' ? 'primary' : 'ghost'} onClick={() => setActiveTab('profile')}>Profile</Button>
      </div>
      <div>
        <Wallet className="z-10">
          <ConnectWallet>
            <Name className="text-inherit" />
          </ConnectWallet>
          <WalletDropdown>
            <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
              <Avatar />
              <Name />
              <Address />
              <EthBalance />
            </Identity>
            <WalletDropdownDisconnect />
          </WalletDropdown>
        </Wallet>
      </div>
    </header>
  );
}