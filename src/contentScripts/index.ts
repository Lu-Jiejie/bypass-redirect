/* eslint-disable no-console */
import { onMessage } from 'webext-bridge/content-script'

function main() {
  console.info('[vitesse-webext] Hello world from content script')

  // communication example: send previous tab title from background page
  onMessage('tab-prev', ({ data }) => {
    console.log(`[vitesse-webext] Navigate from page "${data.title}"`)
  })
}

// Firefox `browser.tabs.executeScript()` requires scripts return a primitive value
(() => {
  main()
})()
