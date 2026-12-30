const reporter = require('cucumber-html-reporter');
const fs = require('fs');
const path = require('path');

const reportsDir = path.join(process.cwd(), 'reports');
const jsonFile = path.join(reportsDir, 'cucumber-report.json');
if (!fs.existsSync(jsonFile)) {
  throw new Error(`Missing Cucumber JSON report: ${jsonFile}. Run the tests first.`);
}

reporter.generate({
  theme: 'bootstrap',
  jsonFile,
  output: path.join(reportsDir, 'cucumber-html-report.html'),
  reportSuiteAsScenarios: true,
  launchReport: false,
  name: 'BioTime Mexico Automation',
  brandTitle: 'BioTime QA',
});
