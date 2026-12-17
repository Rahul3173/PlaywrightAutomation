//Enum -> Enum is used to define a collection of named constant values


//by default- numeric enum
//1. A numeric enum is where members are assigned numeric values, starting from 0 by default and incrementing automatically
// enum browserStatus{

// open,
// closed,
// incognito,
// crashed

// }

// console.log(browserStatus)
/* {
  '0': 'open',
  '1': 'closed',
  '2': 'incognito',
  '3': 'crashed',
  open: 0,
  closed: 1,
  incognito: 2,
  crashed: 3
} */
// console.log(browserStatus.incognito)//2



//2. string enum:A string enum is where each member is assigned a string value explicitly.

// enum testResults{

// pass="passed",
// fail="failed",
// skip="skipped"

// }

// console.log(testResults)//{ pass: 'passed', fail: 'failed', skip: 'skipped' }
// console.log(testResults.skip)//skipped


//3. heterogeneous enum:A heterogeneous enum is that contains both numeric and string values.

enum pwconfig{

    retry,
    dependency,
    headless="true",
    version=156,
    video
}

console.log(pwconfig)

/* {
  '0': 'retry',
  '1': 'dependency',
  '156': 'version',
  '157': 'video',
  retry: 0,
  dependency: 1,
  headless: 'true',
  version: 156,
  video: 157
} */
console.log(pwconfig.version)//156


