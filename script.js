// =============================================================================
//  PythonPrep · Mettl Practice — script.js
//  ✦ Edit your name below ✦
// =============================================================================

const userName_DEFAULT = "Aditya Sharma";   // ← Change your name here

// =============================================================================
//  QUESTION BANK  (8 Questions)
// =============================================================================
const QUESTIONS = [
  // ─── Q1 ────────────────────────────────────────────────────────────────────
  {
    id: 1,
    title: "School Math Club – Special Roll Number Counter",
    subtitle: "Teacher wants to split students by roll numbers with a twist.",
    difficulty: "Easy",
    rules: [
      'Roll number <strong>even AND > 50</strong> → "special even" group',
      'Roll number <strong>odd AND < 50</strong> → "special odd" group',
      'All other roll numbers are <strong>ignored</strong>'
    ],
    task: 'Return a <code>list</code> <code>[count_special_even, count_special_odd]</code>',
    example: {
      input: 'input1 = [12, 55, 60, 47, 75, 33, 80]',
      output: '[2, 2]',
      explanation: 'Special even → 60, 80 (2); Special odd → 47, 33 (2)'
    },
    readonlyCode: '<span class="kw">class</span> <span class="fn">UserMainCode</span>(object):\n    <span class="cm">@classmethod</span>\n    <span class="kw">def</span> <span class="fn">special_count</span>(cls, input1):',
    starterCode: '        special_even = 0\n        special_odd = 0\n\n        for num in input1:\n            # write your conditions here\n            pass\n\n        return [special_even, special_odd]',
    returnCode: '',
    functionName: 'special_count',
    testCases: [
      { input: [[12, 55, 60, 47, 75, 33, 80]], expected: [2, 2], label: 'Test 1' },
      { input: [[52, 11, 100, 49, 3, 70]], expected: [3, 3], label: 'Test 2' },
      { input: [[50, 51, 1, 2]], expected: [0, 1], label: 'Test 3' }
    ],
    hints: [
      { title: 'Hint 1: Even or Odd?', text: 'Use <code>num % 2 == 0</code> to check even, <code>num % 2 != 0</code> for odd.' },
      { title: 'Hint 2: Combine conditions', text: 'Use <code>and</code> to combine: <code>if num % 2 == 0 and num > 50:</code>' },
      { title: 'Hint 3: Count them', text: 'When condition matches, do <code>special_even += 1</code> or <code>special_odd += 1</code>' }
    ],
    solution: '        special_even = 0\n        special_odd = 0\n\n        for num in input1:\n            if num % 2 == 0 and num > 50:\n                special_even += 1\n            elif num % 2 != 0 and num < 50:\n                special_odd += 1\n\n        return [special_even, special_odd]',
    learnFirst: {
      concept: 'Filter & Count Pattern',
      what: 'You have a list of numbers. You need to check each number against some conditions and count how many match.',
      keyIdeas: [
        '<strong>Even number</strong>: divides by 2 with no remainder → <code>num % 2 == 0</code>',
        '<strong>Odd number</strong>: has a remainder when divided by 2 → <code>num % 2 != 0</code>',
        '<strong>Combining conditions</strong>: use <code>and</code> keyword → <code>if A and B:</code>',
        '<strong>Counter pattern</strong>: start at 0, add 1 each time condition is true'
      ],
      template: 'counter = 0\nfor item in my_list:\n    if condition:\n        counter += 1\nreturn counter'
    },
    approach: [
      'Initialize two counters: <code>special_even = 0</code> and <code>special_odd = 0</code>',
      'Loop through each number in the input list',
      'For each number, check: is it even AND greater than 50? If yes, increment special_even',
      'Otherwise, check: is it odd AND less than 50? If yes, increment special_odd',
      'After the loop ends, return both counts as a list'
    ]
  },

  // ─── Q2 ────────────────────────────────────────────────────────────────────
  {
    id: 2,
    title: "Sales Data – Average Units Sold",
    subtitle: "Analyze sales data and calculate the average units sold.",
    difficulty: "Medium",
    rules: [
      'You receive a <strong>dictionary list</strong> representing sales data',
      'Each record has: Date, Product, <strong>Units_Sold</strong>, Unit_Price, Store',
      'Calculate the <strong>average</strong> of all Units_Sold values',
      'Return the result as a <strong>float</strong>'
    ],
    task: 'Return the <code>average</code> (mean) of all <code>Units_Sold</code> values as a <code>float</code>',
    example: {
      input: 'input1 = [\n  {"Units_Sold": 5},\n  {"Units_Sold": 9},\n  {"Units_Sold": 22},\n  {"Units_Sold": 5}\n]',
      output: '10.25',
      explanation: 'Sum = 5+9+22+5 = 41, Count = 4, Average = 41/4 = 10.25'
    },
    readonlyCode: '<span class="kw">class</span> <span class="fn">UserMainCode</span>(object):\n    <span class="cm">@classmethod</span>\n    <span class="kw">def</span> <span class="fn">average_units_sold</span>(cls, input1):',
    starterCode: '        total = 0\n        count = 0\n\n        for record in input1:\n            # extract Units_Sold and accumulate\n            pass\n\n        return total / count if count > 0 else 0.0',
    returnCode: '',
    functionName: 'average_units_sold',
    testCases: [
      { input: [[{"Units_Sold":5},{"Units_Sold":9},{"Units_Sold":22},{"Units_Sold":5}]], expected: 10.25, label: 'Test 1' },
      { input: [[{"Units_Sold":10},{"Units_Sold":20},{"Units_Sold":30}]], expected: 20.0, label: 'Test 2' },
      { input: [[{"Units_Sold":24},{"Units_Sold":25},{"Units_Sold":19},{"Units_Sold":29},{"Units_Sold":15}]], expected: 22.4, label: 'Test 3' }
    ],
    hints: [
      { title: 'Hint 1: Access dict values', text: 'Use <code>record["Units_Sold"]</code> to get the value from each dictionary.' },
      { title: 'Hint 2: Accumulate', text: 'Add each value to <code>total</code> and increment <code>count</code> by 1.' },
      { title: 'Hint 3: Calculate average', text: 'Average = <code>total / count</code>. Make sure count is not zero!' }
    ],
    solution: '        total = 0\n        count = 0\n\n        for record in input1:\n            total += record["Units_Sold"]\n            count += 1\n\n        return total / count if count > 0 else 0.0',
    learnFirst: {
      concept: 'Aggregate from a List of Dicts',
      what: 'You have a list where each item is a dictionary (like a row in a table). You need to pull out one value from each dict and calculate the average.',
      keyIdeas: [
        '<strong>Dictionary access</strong>: <code>record["key"]</code> gets the value for that key',
        '<strong>Sum pattern</strong>: keep a running total → <code>total += value</code>',
        '<strong>Average</strong>: sum divided by count → <code>total / count</code>',
        '<strong>Edge case</strong>: check for empty list to avoid dividing by zero'
      ],
      template: 'total = 0\ncount = 0\nfor record in data:\n    total += record["key"]\n    count += 1\naverage = total / count'
    },
    approach: [
      'Initialize <code>total = 0</code> and <code>count = 0</code>',
      'Loop through each record (dictionary) in the input list',
      'For each record, get the value: <code>record["Units_Sold"]</code>',
      'Add it to total and increment count',
      'After loop, return <code>total / count</code>'
    ]
  },

  // ─── Q3 ────────────────────────────────────────────────────────────────────
  {
    id: 3,
    title: "Top Performers – Sales Threshold Filter",
    subtitle: "Find employees whose sales meet or exceed a target.",
    difficulty: "Easy",
    rules: [
      'You receive a <strong>Dictionary</strong> (name → sales amount)',
      'You receive a <strong>threshold</strong> value (integer)',
      'Return names with sales <strong>greater than or equal to</strong> threshold',
      'The returned list may be in <strong>any order</strong>'
    ],
    task: 'Return a <code>List[String]</code> of employee names whose sales are <code>>= threshold</code>',
    example: {
      input: 'input1 = {"Arun": 12000, "Beena": 18000,\n          "Charan": 9000, "Divya": 15000}\ninput2 = 15000',
      output: '["Beena", "Divya"]',
      explanation: 'Beena (18000 >= 15000) ✓, Divya (15000 >= 15000) ✓, others below threshold'
    },
    readonlyCode: '<span class="kw">class</span> <span class="fn">UserMainCode</span>(object):\n    <span class="cm">@classmethod</span>\n    <span class="kw">def</span> <span class="fn">top_performers</span>(cls, input1, input2):',
    starterCode: '        result = []\n\n        # loop through dictionary and filter\n\n        return result',
    returnCode: '',
    functionName: 'top_performers',
    testCases: [
      { input: [{"Arun":12000,"Beena":18000,"Charan":9000,"Divya":15000}, 15000], expected: ["Beena","Divya"], label: 'Test 1', orderIndependent: true },
      { input: [{"X":100,"Y":200,"Z":300}, 150], expected: ["Y","Z"], label: 'Test 2', orderIndependent: true },
      { input: [{"A":50,"B":50}, 50], expected: ["A","B"], label: 'Test 3', orderIndependent: true }
    ],
    hints: [
      { title: 'Hint 1: Loop a dictionary', text: 'Use <code>for name, sales in input1.items():</code> to get both key and value.' },
      { title: 'Hint 2: Compare', text: 'Check <code>if sales >= input2:</code> (input2 is the threshold).' },
      { title: 'Hint 3: Collect results', text: 'Use <code>result.append(name)</code> to add matching names to the list.' }
    ],
    solution: '        result = []\n\n        for name, sales in input1.items():\n            if sales >= input2:\n                result.append(name)\n\n        return result',
    learnFirst: {
      concept: 'Filter & Collect from Dictionary',
      what: 'You have a dictionary where keys are names and values are numbers. You need to find which names have values that meet a condition.',
      keyIdeas: [
        '<strong>.items()</strong> gives you both key and value: <code>for k, v in dict.items():</code>',
        '<strong>Filtering</strong>: check each value against the threshold',
        '<strong>Collecting</strong>: use <code>.append()</code> to add to a result list',
        '<strong>One-liner alternative</strong>: <code>[k for k,v in d.items() if v >= t]</code>'
      ],
      template: 'result = []\nfor key, value in my_dict.items():\n    if value >= threshold:\n        result.append(key)\nreturn result'
    },
    approach: [
      'Create an empty list: <code>result = []</code>',
      'Loop through dictionary using <code>.items()</code> to get name + sales',
      'If sales >= input2 (threshold), append name to result',
      'Return the result list'
    ]
  },

  // ─── Q4 ────────────────────────────────────────────────────────────────────
  {
    id: 4,
    title: "Palindrome Checker – String Reversal",
    subtitle: "Check if each string in a list reads the same forwards and backwards.",
    difficulty: "Easy",
    rules: [
      'You receive a <strong>list of strings</strong>',
      'A palindrome reads the same <strong>forwards and backwards</strong> (e.g., "madam")',
      'Comparison should be <strong>case-insensitive</strong>',
      'Return a list of <strong>only the palindromes</strong>'
    ],
    task: 'Return a <code>List[String]</code> of strings that are palindromes',
    example: {
      input: 'input1 = ["madam", "hello", "racecar", "world", "level"]',
      output: '["madam", "racecar", "level"]',
      explanation: '"madam" reversed = "madam" ✓, "hello" reversed = "olleh" ✗, "racecar" ✓, "level" ✓'
    },
    readonlyCode: '<span class="kw">class</span> <span class="fn">UserMainCode</span>(object):\n    <span class="cm">@classmethod</span>\n    <span class="kw">def</span> <span class="fn">find_palindromes</span>(cls, input1):',
    starterCode: '        result = []\n\n        for word in input1:\n            # check if word is a palindrome\n            pass\n\n        return result',
    returnCode: '',
    functionName: 'find_palindromes',
    testCases: [
      { input: [["madam", "hello", "racecar", "world", "level"]], expected: ["madam", "racecar", "level"], label: 'Test 1' },
      { input: [["abc", "aba", "xy", "xyx"]], expected: ["aba", "xyx"], label: 'Test 2' },
      { input: [["Noon", "Moon"]], expected: ["Noon"], label: 'Test 3' }
    ],
    hints: [
      { title: 'Hint 1: Reverse a string', text: 'In Python, <code>word[::-1]</code> reverses a string. "hello"[::-1] = "olleh"' },
      { title: 'Hint 2: Case-insensitive', text: 'Use <code>word.lower()</code> to convert to lowercase before comparing.' },
      { title: 'Hint 3: Compare', text: '<code>if word.lower() == word[::-1].lower():</code> then it\'s a palindrome!' }
    ],
    solution: '        result = []\n\n        for word in input1:\n            if word.lower() == word[::-1].lower():\n                result.append(word)\n\n        return result',
    learnFirst: {
      concept: 'String Reversal & Comparison',
      what: 'A palindrome is a word that reads the same forwards and backwards. You need to check each string and collect the ones that match.',
      keyIdeas: [
        '<strong>Reverse a string</strong>: <code>word[::-1]</code> — uses slicing with step -1',
        '<strong>Case-insensitive</strong>: <code>.lower()</code> converts to lowercase',
        '<strong>Compare</strong>: check if original == reversed',
        '<strong>Collect matches</strong>: use <code>.append()</code>'
      ],
      template: 'result = []\nfor word in words:\n    if word.lower() == word[::-1].lower():\n        result.append(word)\nreturn result'
    },
    approach: [
      'Create an empty list <code>result = []</code>',
      'Loop through each word in the input list',
      'For each word, reverse it using <code>word[::-1]</code>',
      'Compare lowercase original with lowercase reversed',
      'If they match, append the original word to result',
      'Return the result list'
    ]
  },

  // ─── Q5 ────────────────────────────────────────────────────────────────────
  {
    id: 5,
    title: "Sum of Digits – Number Breakdown",
    subtitle: "Calculate the sum of all digits in each number from a list.",
    difficulty: "Easy",
    rules: [
      'You receive a <strong>list of positive integers</strong>',
      'For each number, calculate the <strong>sum of its digits</strong>',
      'Return a <strong>list of digit sums</strong> in the same order'
    ],
    task: 'Return a <code>list</code> where each element is the <code>sum of digits</code> of the corresponding input number',
    example: {
      input: 'input1 = [123, 45, 9, 100]',
      output: '[6, 9, 9, 1]',
      explanation: '1+2+3=6, 4+5=9, 9=9, 1+0+0=1'
    },
    readonlyCode: '<span class="kw">class</span> <span class="fn">UserMainCode</span>(object):\n    <span class="cm">@classmethod</span>\n    <span class="kw">def</span> <span class="fn">digit_sums</span>(cls, input1):',
    starterCode: '        result = []\n\n        for num in input1:\n            # calculate sum of digits of num\n            pass\n\n        return result',
    returnCode: '',
    functionName: 'digit_sums',
    testCases: [
      { input: [[123, 45, 9, 100]], expected: [6, 9, 9, 1], label: 'Test 1' },
      { input: [[999, 10, 55]], expected: [27, 1, 10], label: 'Test 2' },
      { input: [[0, 11, 222]], expected: [0, 2, 6], label: 'Test 3' }
    ],
    hints: [
      { title: 'Hint 1: Convert to string', text: 'Convert number to string: <code>str(num)</code>, then loop through each character (digit).' },
      { title: 'Hint 2: Sum digits', text: 'Use <code>sum(int(d) for d in str(num))</code> to get the digit sum in one line.' },
      { title: 'Hint 3: Alternative method', text: 'You can also use <code>num % 10</code> to get the last digit and <code>num // 10</code> to remove it.' }
    ],
    solution: '        result = []\n\n        for num in input1:\n            digit_sum = sum(int(d) for d in str(num))\n            result.append(digit_sum)\n\n        return result',
    learnFirst: {
      concept: 'Digit Extraction & Summation',
      what: 'You need to break a number into its individual digits and add them up. The easiest way is to convert the number to a string and loop through each character.',
      keyIdeas: [
        '<strong>Convert to string</strong>: <code>str(123)</code> → <code>"123"</code>',
        '<strong>Loop characters</strong>: <code>for d in str(num):</code> gives each digit as a character',
        '<strong>Convert back to int</strong>: <code>int(d)</code> converts character back to number',
        '<strong>Sum shortcut</strong>: <code>sum(int(d) for d in str(num))</code>'
      ],
      template: 'result = []\nfor num in numbers:\n    digit_sum = sum(int(d) for d in str(num))\n    result.append(digit_sum)\nreturn result'
    },
    approach: [
      'Create an empty list <code>result = []</code>',
      'Loop through each number in the input',
      'Convert the number to a string to access individual digits',
      'Sum up each digit (convert char back to int)',
      'Append the digit sum to result',
      'Return the result list'
    ]
  },

  // ─── Q6 ────────────────────────────────────────────────────────────────────
  {
    id: 6,
    title: "Word Frequency Counter",
    subtitle: "Count how many times each word appears in a sentence.",
    difficulty: "Medium",
    rules: [
      'You receive a <strong>string</strong> (sentence with words separated by spaces)',
      'Count the <strong>frequency</strong> of each word',
      'Comparison should be <strong>case-insensitive</strong>',
      'Return a <strong>dictionary</strong> with words (lowercase) as keys and counts as values'
    ],
    task: 'Return a <code>dict</code> mapping each <code>lowercase word</code> to its <code>frequency count</code>',
    example: {
      input: 'input1 = "Hello world hello Python world hello"',
      output: '{"hello": 3, "world": 2, "python": 1}',
      explanation: '"hello" appears 3 times, "world" 2 times, "python" 1 time (all lowercase)'
    },
    readonlyCode: '<span class="kw">class</span> <span class="fn">UserMainCode</span>(object):\n    <span class="cm">@classmethod</span>\n    <span class="kw">def</span> <span class="fn">word_frequency</span>(cls, input1):',
    starterCode: '        freq = {}\n\n        words = input1.split()\n        for word in words:\n            # count each word (case-insensitive)\n            pass\n\n        return freq',
    returnCode: '',
    functionName: 'word_frequency',
    testCases: [
      { input: ["Hello world hello Python world hello"], expected: {"hello": 3, "world": 2, "python": 1}, label: 'Test 1' },
      { input: ["a b a c b a"], expected: {"a": 3, "b": 2, "c": 1}, label: 'Test 2' },
      { input: ["Test"], expected: {"test": 1}, label: 'Test 3' }
    ],
    hints: [
      { title: 'Hint 1: Split the string', text: '<code>input1.split()</code> splits the sentence into a list of words.' },
      { title: 'Hint 2: Lowercase', text: 'Use <code>word.lower()</code> to make comparison case-insensitive.' },
      { title: 'Hint 3: Count pattern', text: 'Use <code>freq[w] = freq.get(w, 0) + 1</code> — <code>.get(w, 0)</code> returns 0 if key doesn\'t exist yet.' }
    ],
    solution: '        freq = {}\n\n        words = input1.split()\n        for word in words:\n            w = word.lower()\n            freq[w] = freq.get(w, 0) + 1\n\n        return freq',
    learnFirst: {
      concept: 'Frequency Counting with Dictionaries',
      what: 'You need to count how many times each word appears. Dictionaries are perfect for this — use words as keys and counts as values.',
      keyIdeas: [
        '<strong>Split string</strong>: <code>"hello world".split()</code> → <code>["hello", "world"]</code>',
        '<strong>dict.get(key, default)</strong>: returns the value for key, or default if key doesn\'t exist',
        '<strong>Count pattern</strong>: <code>d[k] = d.get(k, 0) + 1</code> — start at 0, add 1 each time',
        '<strong>Case-insensitive</strong>: always use <code>.lower()</code> before counting'
      ],
      template: 'freq = {}\nfor word in sentence.split():\n    w = word.lower()\n    freq[w] = freq.get(w, 0) + 1\nreturn freq'
    },
    approach: [
      'Create an empty dictionary <code>freq = {}</code>',
      'Split the input string into words using <code>.split()</code>',
      'Loop through each word',
      'Convert to lowercase with <code>.lower()</code>',
      'Use <code>.get(word, 0) + 1</code> to increment the count',
      'Return the frequency dictionary'
    ]
  },

  // ─── Q7 ────────────────────────────────────────────────────────────────────
  {
    id: 7,
    title: "Second Largest Number Finder",
    subtitle: "Find the second largest number in a list without using sort.",
    difficulty: "Medium",
    rules: [
      'You receive a <strong>list of integers</strong> (at least 2 elements)',
      'Find the <strong>second largest</strong> unique value',
      'Do <strong>NOT</strong> use sort() or sorted()',
      'If all elements are the same, return that element'
    ],
    task: 'Return the <code>second largest</code> unique number as an <code>integer</code>',
    example: {
      input: 'input1 = [10, 5, 20, 20, 8]',
      output: '10',
      explanation: 'Largest = 20, Second largest = 10 (ignoring duplicate 20)'
    },
    readonlyCode: '<span class="kw">class</span> <span class="fn">UserMainCode</span>(object):\n    <span class="cm">@classmethod</span>\n    <span class="kw">def</span> <span class="fn">second_largest</span>(cls, input1):',
    starterCode: '        first = float(\"-inf\")\n        second = float(\"-inf\")\n\n        for num in input1:\n            # track first and second largest\n            pass\n\n        return second if second != float(\"-inf\") else first',
    returnCode: '',
    functionName: 'second_largest',
    testCases: [
      { input: [[10, 5, 20, 20, 8]], expected: 10, label: 'Test 1' },
      { input: [[1, 2, 3, 4, 5]], expected: 4, label: 'Test 2' },
      { input: [[7, 7, 7]], expected: 7, label: 'Test 3' }
    ],
    hints: [
      { title: 'Hint 1: Two trackers', text: 'Keep two variables: <code>first</code> (largest) and <code>second</code> (second largest). Start both at negative infinity.' },
      { title: 'Hint 2: Update logic', text: 'If <code>num > first</code>: move first to second, then update first. Elif <code>num > second and num != first</code>: update second.' },
      { title: 'Hint 3: Edge case', text: 'If all numbers are the same, second stays at -inf. Return first in that case.' }
    ],
    solution: '        first = float(\"-inf\")\n        second = float(\"-inf\")\n\n        for num in input1:\n            if num > first:\n                second = first\n                first = num\n            elif num > second and num != first:\n                second = num\n\n        return second if second != float(\"-inf\") else first',
    learnFirst: {
      concept: 'Tracking Multiple Maximums',
      what: 'Instead of sorting (which costs extra time), you can find the second largest by keeping track of the top two values as you scan through the list once.',
      keyIdeas: [
        '<strong>Two variables</strong>: <code>first</code> and <code>second</code> for top 2 values',
        '<strong>float("-inf")</strong>: negative infinity — smaller than any number, good starting value',
        '<strong>Update rule</strong>: when you find a new max, the old max becomes second',
        '<strong>Skip duplicates</strong>: use <code>num != first</code> to avoid counting the same value twice'
      ],
      template: 'first = float("-inf")\nsecond = float("-inf")\nfor num in nums:\n    if num > first:\n        second = first\n        first = num\n    elif num > second and num != first:\n        second = num'
    },
    approach: [
      'Initialize <code>first</code> and <code>second</code> to negative infinity',
      'Loop through each number in the list',
      'If num is greater than first: shift first → second, then update first',
      'Elif num is greater than second AND not equal to first: update second',
      'After loop, return second (or first if all values were the same)'
    ]
  },

  // ─── Q8 ────────────────────────────────────────────────────────────────────
  {
    id: 8,
    title: "Vowel Counter – String Analysis",
    subtitle: "Count vowels and consonants in a given string.",
    difficulty: "Easy",
    rules: [
      'You receive a <strong>string</strong> (may contain spaces and special chars)',
      'Count only <strong>alphabetic characters</strong>',
      'Return <strong>[vowel_count, consonant_count]</strong>',
      'Vowels are: a, e, i, o, u (case-insensitive)'
    ],
    task: 'Return a <code>list</code> <code>[vowel_count, consonant_count]</code>',
    example: {
      input: 'input1 = "Hello World!"',
      output: '[3, 7]',
      explanation: 'Vowels: e, o, o = 3; Consonants: H, l, l, W, r, l, d = 7; "!" and space are ignored'
    },
    readonlyCode: '<span class="kw">class</span> <span class="fn">UserMainCode</span>(object):\n    <span class="cm">@classmethod</span>\n    <span class="kw">def</span> <span class="fn">count_vowels_consonants</span>(cls, input1):',
    starterCode: '        vowels = 0\n        consonants = 0\n\n        for char in input1:\n            # check if alphabetic, then vowel or consonant\n            pass\n\n        return [vowels, consonants]',
    returnCode: '',
    functionName: 'count_vowels_consonants',
    testCases: [
      { input: ["Hello World!"], expected: [3, 7], label: 'Test 1' },
      { input: ["aeiou"], expected: [5, 0], label: 'Test 2' },
      { input: ["Python 3.11"], expected: [1, 5], label: 'Test 3' }
    ],
    hints: [
      { title: 'Hint 1: Check alphabetic', text: 'Use <code>char.isalpha()</code> to check if a character is a letter (ignores spaces, digits, symbols).' },
      { title: 'Hint 2: Check vowels', text: 'Use <code>char.lower() in "aeiou"</code> to check if it\'s a vowel.' },
      { title: 'Hint 3: Else = consonant', text: 'If it\'s alphabetic but NOT a vowel, it\'s a consonant.' }
    ],
    solution: '        vowels = 0\n        consonants = 0\n\n        for char in input1:\n            if char.isalpha():\n                if char.lower() in \"aeiou\":\n                    vowels += 1\n                else:\n                    consonants += 1\n\n        return [vowels, consonants]',
    learnFirst: {
      concept: 'Character Classification',
      what: 'You need to go through each character in a string, check what type it is (vowel, consonant, or neither), and count accordingly.',
      keyIdeas: [
        '<strong>.isalpha()</strong>: returns True if the character is a letter',
        '<strong>in operator</strong>: <code>char in "aeiou"</code> checks membership',
        '<strong>.lower()</strong>: makes comparison case-insensitive',
        '<strong>Two counters</strong>: one for vowels, one for consonants'
      ],
      template: 'vowels = 0\nconsonants = 0\nfor char in text:\n    if char.isalpha():\n        if char.lower() in "aeiou":\n            vowels += 1\n        else:\n            consonants += 1'
    },
    approach: [
      'Initialize two counters: <code>vowels = 0</code>, <code>consonants = 0</code>',
      'Loop through each character in the input string',
      'Check if the character is alphabetic with <code>.isalpha()</code>',
      'If it is, check if it\'s a vowel using <code>char.lower() in "aeiou"</code>',
      'If vowel → increment vowels, else → increment consonants',
      'Return <code>[vowels, consonants]</code>'
    ]
  }
];


// =============================================================================
//  APP STATE
// =============================================================================
let currentQ = 0;
let hintsRevealed = [];
let userName = localStorage.getItem('mettlUserName') || userName_DEFAULT;


// =============================================================================
//  USER PERSONALIZATION
// =============================================================================
function editUserName() {
  const newName = prompt('Enter your name:', userName);
  if (newName && newName.trim()) {
    userName = newName.trim();
    localStorage.setItem('mettlUserName', userName);
    document.getElementById('user-name-display').textContent = userName;
  }
}


// =============================================================================
//  INIT
// =============================================================================
function init() {
  document.getElementById('user-name-display').textContent = userName;
  loadQuestion(0);
}


// =============================================================================
//  LOAD QUESTION
// =============================================================================
function loadQuestion(idx) {
  currentQ = idx;
  hintsRevealed = [];
  const q = QUESTIONS[idx];

  // Progress dots
  const dotsEl = document.getElementById('progress-dots');
  dotsEl.innerHTML = QUESTIONS.map((_, i) =>
    `<div class="progress-dot ${i < idx ? 'done' : ''} ${i === idx ? 'current' : ''}"></div>`
  ).join('');
  document.getElementById('q-counter').textContent = `Q ${idx + 1}/${QUESTIONS.length}`;

  // Left panel — Problem tab
  document.getElementById('q-num').textContent = `QUESTION ${q.id}`;
  const diffEl = document.getElementById('q-diff');
  diffEl.textContent = q.difficulty;
  diffEl.className = 'q-diff diff-' + q.difficulty.toLowerCase();
  document.getElementById('q-title').textContent = q.title;
  document.getElementById('q-subtitle').textContent = q.subtitle;
  document.getElementById('rules-list').innerHTML = q.rules.map(r => `<li>${r}</li>`).join('');
  document.getElementById('task-text').innerHTML = q.task;
  document.getElementById('example-input').textContent = q.example.input;
  document.getElementById('example-output').textContent = q.example.output;
  document.getElementById('explanation-text').textContent = q.example.explanation;
  document.getElementById('explanation-text').classList.remove('show');

  // Left panel — Learn First tab
  const learnEl = document.getElementById('learn-content');
  const lf = q.learnFirst;
  learnEl.innerHTML = `
    <div class="learn-card"><h3>🎯 Concept: ${lf.concept}</h3><p>${lf.what}</p></div>
    <div class="learn-card"><h3>🔑 Key Ideas</h3><ul>${lf.keyIdeas.map(k => `<li>${k}</li>`).join('')}</ul></div>
    <div class="learn-card"><h3>📋 Template Pattern</h3><pre style="background:var(--code-bg);padding:14px;border-radius:8px;font-family:'JetBrains Mono',monospace;font-size:.82rem;line-height:1.6;margin-top:8px;border:1px solid var(--border)">${lf.template}</pre></div>`;

  // Left panel — Approach tab
  const appEl = document.getElementById('approach-content');
  appEl.innerHTML = q.approach.map((step, i) =>
    `<div style="display:flex;gap:12px;margin:12px 0;align-items:flex-start">
      <div style="min-width:28px;height:28px;border-radius:50%;background:var(--accent);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:.8rem">${i + 1}</div>
      <p style="font-size:.88rem;line-height:1.6">${step}</p>
    </div>`
  ).join('');

  // Right panel — Editor
  document.getElementById('editor-q-num').textContent = `QUESTION ${q.id}`;
  document.getElementById('code-readonly').innerHTML = q.readonlyCode;
  document.getElementById('code-editor').value = q.starterCode;
  document.getElementById('code-return').textContent = q.returnCode || '';

  // Reset test results
  document.getElementById('test-results-body').innerHTML =
    '<p class="test-placeholder">Click ▶ Run → your code runs against real test cases. No shortcuts!</p>';

  // Reset hints
  buildHintsPanel(q);
  document.getElementById('hints-panel').classList.remove('show');

  // Footer
  document.getElementById('q-info').textContent = `Question ${idx + 1} of ${QUESTIONS.length}`;

  // Switch to Problem tab
  switchLeftTab('problem');
}


// =============================================================================
//  LEFT TABS
// =============================================================================
function switchLeftTab(tab) {
  document.querySelectorAll('.left-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.left-pane').forEach(p => p.classList.remove('active'));
  document.querySelector(`.left-tab[data-tab="${tab}"]`).classList.add('active');
  document.getElementById(`pane-${tab}`).classList.add('active');
}


// =============================================================================
//  HINTS
// =============================================================================
function buildHintsPanel(q) {
  const panel = document.getElementById('hints-list');
  panel.innerHTML = q.hints.map((h, i) => `
    <div class="hint-item" id="hint-${i}">
      <h4>${h.title}</h4>
      <p id="hint-text-${i}">${h.text}</p>
      <button class="hint-reveal-btn" id="hint-btn-${i}" onclick="revealHint(${i})">Reveal Hint</button>
    </div>
  `).join('');
}

function toggleHints() {
  document.getElementById('hints-panel').classList.toggle('show');
}

function revealHint(idx) {
  document.getElementById(`hint-text-${idx}`).classList.add('show');
  document.getElementById(`hint-btn-${idx}`).classList.add('used');
}


// =============================================================================
//  SOLUTION
// =============================================================================
function showSolution() {
  const q = QUESTIONS[currentQ];
  if (confirm('Are you sure? Try solving it yourself first! Click OK to reveal the solution.')) {
    document.getElementById('code-editor').value = q.solution;
  }
}


// =============================================================================
//  EXPLANATION
// =============================================================================
function toggleExplanation() {
  document.getElementById('explanation-text').classList.toggle('show');
}


// =============================================================================
//  NAVIGATION
// =============================================================================
function prevQuestion() {
  if (currentQ > 0) loadQuestion(currentQ - 1);
}
function nextQuestion() {
  if (currentQ < QUESTIONS.length - 1) loadQuestion(currentQ + 1);
}


// =============================================================================
//  CODE EXECUTION (Skulpt — real Python in the browser)
// =============================================================================
function runCode() {
  const q = QUESTIONS[currentQ];
  const userCode = document.getElementById('code-editor').value;
  const resultsBody = document.getElementById('test-results-body');

  resultsBody.innerHTML = '<p class="test-placeholder" style="color:var(--orange)">⏳ Running tests...</p>';

  // Build full Python script
  const funcName = q.functionName;
  const numArgs = q.testCases[0].input.length;

  // Build the class with user code
  let fullCode = `class UserMainCode(object):\n    @classmethod\n    def ${funcName}(cls`;
  if (numArgs === 1) fullCode += ', input1):\n';
  else if (numArgs === 2) fullCode += ', input1, input2):\n';
  else fullCode += '):\n';
  fullCode += userCode + '\n\n';

  // Add test execution
  fullCode += `import json\nresults = []\n`;
  q.testCases.forEach((tc, i) => {
    const argsStr = tc.input.map(a => JSON.stringify(a)).join(', ');
    fullCode += `try:\n    _out = UserMainCode.${funcName}(${argsStr})\n    results.append(json.dumps(_out))\nexcept Exception as e:\n    results.append("ERROR:" + str(e))\n`;
  });
  fullCode += `print("|||".join(results))\n`;

  // Execute with Skulpt
  let outputText = '';
  function outf(text) { outputText += text; }
  function builtinRead(x) {
    if (Sk.builtinFiles === undefined || Sk.builtinFiles["files"][x] === undefined) {
      throw "File not found: '" + x + "'";
    }
    return Sk.builtinFiles["files"][x];
  }

  Sk.configure({
    output: outf,
    read: builtinRead,
    __future__: Sk.python3
  });

  Sk.misceval.asyncToPromise(function () {
    return Sk.importMainWithBody("<stdin>", false, fullCode, true);
  }).then(function () {
    // Parse results
    const outputs = outputText.trim().split('|||');
    let html = '';
    let allPass = true;

    q.testCases.forEach((tc, i) => {
      const raw = (outputs[i] || '').trim();
      const isError = raw.startsWith('ERROR:');
      let actual, passed;

      if (isError) {
        actual = raw;
        passed = false;
      } else {
        try {
          actual = JSON.parse(raw);
        } catch (e) {
          actual = raw;
        }
        passed = compareResults(actual, tc.expected, tc.orderIndependent);
      }

      if (!passed) allPass = false;

      html += `<div class="test-case">
        <span class="test-icon ${passed ? 'test-pass' : 'test-fail'}">${passed ? '✅' : '❌'}</span>
        <div class="test-detail">
          <strong>${tc.label}</strong>: ${passed ? 'Passed!' : 'Failed'}
          ${!passed ? `<div class="expected">Expected: ${JSON.stringify(tc.expected)}</div><div class="actual-wrong">Got: ${JSON.stringify(actual)}</div>` : ''}
        </div>
      </div>`;
    });

    if (allPass) {
      html = `<div style="text-align:center;padding:12px;color:var(--green);font-weight:700;font-size:1rem">🎉 All tests passed! Great job!</div>` + html;
    }

    resultsBody.innerHTML = html;

    // Update progress dot
    if (allPass) {
      document.querySelectorAll('.progress-dot')[currentQ].classList.add('done');
    }

  }).catch(function (err) {
    resultsBody.innerHTML = `<div class="test-case">
      <span class="test-icon test-fail">❌</span>
      <div class="test-detail">
        <strong>Error</strong>
        <div class="actual-wrong">${err.toString()}</div>
      </div>
    </div>`;
  });
}


// =============================================================================
//  RESULT COMPARISON
// =============================================================================
function compareResults(actual, expected, orderIndependent) {
  // Order-independent array comparison
  if (orderIndependent && Array.isArray(actual) && Array.isArray(expected)) {
    if (actual.length !== expected.length) return false;
    const sortA = [...actual].sort();
    const sortE = [...expected].sort();
    return JSON.stringify(sortA) === JSON.stringify(sortE);
  }
  // Float comparison (with tolerance)
  if (typeof expected === 'number' && typeof actual === 'number') {
    return Math.abs(actual - expected) < 0.01;
  }
  // Deep equality via JSON
  return JSON.stringify(actual) === JSON.stringify(expected);
}


// =============================================================================
//  EDITOR SETUP & INIT
// =============================================================================
document.addEventListener('DOMContentLoaded', () => {
  // Tab key support in code editor
  const editor = document.getElementById('code-editor');
  editor.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = this.selectionStart;
      const end = this.selectionEnd;
      this.value = this.value.substring(0, start) + '    ' + this.value.substring(end);
      this.selectionStart = this.selectionEnd = start + 4;
    }
  });
  init();
});
