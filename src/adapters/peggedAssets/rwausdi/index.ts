import { addChainExports } from "../helper/getSupply";
import {ChainContracts,
} from "../peggedAsset.type";

const chainContracts:ChainContracts = {
  ethereum: {
    issued: ["0xa39986f96b80d04e8d7aeaaf47175f47c23fd0f4"],
  },
};



// rwAUSDI uses 6 decimals (like USDC)
const adapter = addChainExports(chainContracts, undefined, {
  pegType: 'peggedUSD',
  decimals: 6
});

export default adapter;