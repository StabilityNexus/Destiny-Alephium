import { Deployer, DeployFunction, Network } from '@alephium/cli';
import { DummyOracle } from '../artifacts/ts';
import { MINIMAL_CONTRACT_DEPOSIT } from '@alephium/web3';

// This deploy function will be called by cli deployment tool automatically
// Note that deployment scripts should prefixed with numbers (starting from 0)
const deployDummyOracle: DeployFunction<{}> = async (
  deployer: Deployer,
  network: Network<{}>
): Promise<void> => {
  const result = await deployer.deployContract(DummyOracle, {
    initialFields: {
      value: BigInt(6240616040456)
    },
    initialAttoAlphAmount: MINIMAL_CONTRACT_DEPOSIT
  });
  console.log('Dummy Oracle contract id: ' + result.contractInstance.contractId);
  console.log('Dummy Oracle Fetcher address: ' + result.contractInstance.address);
};

export default deployDummyOracle;
