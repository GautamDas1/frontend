import { http, createConfig } from 'wagmi'
import { mainnet, polygon, hardhat } from 'wagmi/chains'
import { injected } from 'wagmi/connectors'

export const config = createConfig({
    chains: [hardhat, polygon, mainnet],
    connectors: [
        injected(),
    ],
    transports: {
        [hardhat.id]: http(),
        [polygon.id]: http(),
        [mainnet.id]: http(),
    },
})
