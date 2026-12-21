import { Deployer, DeployFunction, Network } from '@alephium/cli';
import { OracleFetcher } from '../artifacts/ts';
import { MINIMAL_CONTRACT_DEPOSIT } from '@alephium/web3';

// This deploy function will be called by cli deployment tool automatically
// Note that deployment scripts should prefixed with numbers (starting from 0)
const deployOracleFetcher: DeployFunction<{}> = async (
  deployer: Deployer,
  network: Network<{}>
): Promise<void> => {
  const result = await deployer.deployContract(OracleFetcher, {
    initialFields: {
      oracle: 'vKdWgyqtQZzAV7eoMXxQCkyiNtceViGZheXC1iHbKFDZ'
    },
    initialAttoAlphAmount: MINIMAL_CONTRACT_DEPOSIT
  });
  console.log('Oracle Fetcher contract id: ' + result.contractInstance.contractId);
  console.log('Oracle Fetcher address: ' + result.contractInstance.address);
};

export default deployOracleFetcher;
