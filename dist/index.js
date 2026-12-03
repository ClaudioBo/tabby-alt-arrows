// tabby-alt-arrows
// Copyright (C) 2026 Claudio Bo
// SPDX-License-Identifier: GPL-3.0-or-later
//
// xterm.js (used by Tabby) rewrites Alt+Up/Down into Ctrl+Up/Down on Linux/Windows.
// This plugin intercepts those keys first and sends the real Alt sequences,
// so byobu/tmux bindings like M-Up / M-Down work as in other terminals.
const { NgModule } = require('@angular/core')
const { AppService } = require('tabby-core')

const SEQUENCES = {
    ArrowUp: '\x1b[1;3A',
    ArrowDown: '\x1b[1;3B',
}

function getTerminal (app) {
    let tab = app.activeTab
    if (tab && typeof tab.getFocusedTab === 'function') {
        tab = tab.getFocusedTab()
    }
    return tab && typeof tab.sendInput === 'function' ? tab : null
}

class AltArrowsModule {
    constructor (app) {
        window.addEventListener('keydown', event => {
            const seq = SEQUENCES[event.key]
            if (!seq || !event.altKey || event.ctrlKey || event.shiftKey || event.metaKey) {
                return
            }
            const target = document.activeElement
            if (!target || !target.closest || !target.closest('.xterm')) {
                return
            }
            const terminal = getTerminal(app)
            if (!terminal) {
                return
            }
            event.preventDefault()
            event.stopImmediatePropagation()
            terminal.sendInput(seq)
        }, true)
    }
}

AltArrowsModule.ctorParameters = () => [{ type: AppService }]
if (typeof Reflect !== 'undefined' && Reflect.defineMetadata) {
    Reflect.defineMetadata('design:paramtypes', [AppService], AltArrowsModule)
}

module.exports = NgModule({})(AltArrowsModule)
module.exports.default = module.exports
