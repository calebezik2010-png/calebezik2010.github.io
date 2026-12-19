# Tether Wallet

A responsive, read-only USDT wallet dashboard frontend.

## Networks displayed
- TRON (TRC20)
- Ethereum (ERC20)
- BNB Smart Chain (BEP20)

## Run locally
Open `index.html` in a browser, or use VS Code Live Server.

## GitHub Pages
This project is stored in the `tether-wallet/` subdirectory of the account's GitHub Pages repository. Once GitHub Pages is enabled for the repository's main branch and root folder, it should be available at:

https://calebezik2010-png.github.io/tether-wallet/

## Current status
This is a frontend prototype. It does not yet connect to blockchain APIs, display live balances, or retrieve transaction history. The displayed zero balance is a placeholder, not a verified wallet balance.

## Security
The frontend does not request seed phrases or private keys. Live integration should use read-only public address lookups and trusted blockchain data providers.
