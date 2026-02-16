//  # Optional colored logs, senior styleimport chalk from 'chalk';

export const log = {
  success: (msg) => console.log(chalk.green('✅', msg)),
  error: (msg) => console.log(chalk.red('❌', msg)),
  info: (msg) => console.log(chalk.blue('ℹ️', msg)),
};
