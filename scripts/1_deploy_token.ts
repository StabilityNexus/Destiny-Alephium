import { Deployer, DeployFunction, Network } from '@alephium/cli';
import { Token } from '../artifacts/ts';
import { MINIMAL_CONTRACT_DEPOSIT, ONE_ALPH, stringToHex, ZERO_ADDRESS } from '@alephium/web3';

// This deploy function will be called by cli deployment tool automatically
// Note that deployment scripts should prefixed with numbers (starting from 0)
const deployToken: DeployFunction<{}> = async (
  deployer: Deployer,
  network: Network<{}>
): Promise<void> => {
  const result = await deployer.deployContract(Token, {
    issueTokenAmount: ONE_ALPH,
    issueTokenTo: deployer.account.address,
    initialFields: {
      symbol: stringToHex('USDC'),
      name: stringToHex('USDC'),
      decimals: BigInt(6),
      supply: BigInt(35_000_000_000) * BigInt(1e6),
      realSupply: BigInt(35_000_000_000) * BigInt(1e6),
      selfOwner: ZERO_ADDRESS
    },
    initialAttoAlphAmount: MINIMAL_CONTRACT_DEPOSIT
  });
  console.log('Token contract id: ' + result.contractInstance.contractId);
  console.log('Token contract address: ' + result.contractInstance.address);
};

export default deployToken;
