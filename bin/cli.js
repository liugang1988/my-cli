#!/usr/bin/env node
const {program} = require('commander')

// 定义命令
const options = require('../core/options')
// 初始化选项
options(program)
// 定义命令
const commands = require('../core/commands')
commands(program)


program.parse(process.argv)