export interface AirdropEvent {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  type: 'Airdrop' | 'Binance Event';
  date: string;
  token: string;
  tokenImage: string;
  category: 'DeFi' | 'NFT' | 'Gaming' | 'Infrastructure' | 'Launchpad';
}
