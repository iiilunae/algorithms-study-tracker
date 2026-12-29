window.QUIZ_SETS = window.QUIZ_SETS || [];

window.QUIZ_SETS.push(
  {
    id: "ch1",
    group: "sayed",
    groupTitle: "Exam-Style — د. سيد",
    title: "Chapter 1: Preliminaries for Analysis of Algorithms",
    shortTitle: "Ch 1: Preliminaries",
    subtitle: "20 سؤال • ص 3 (الأسئلة) | ص 26–30 (الحلول)",
    questions: [
      {
        n: "1",
        q: "The sum ∑_{i=0}^{n} 2^i equals to",
        options: { A: "n·2^n", B: "2^n − 1", C: "2^{n+1}", D: "2^{n+1} − 1" },
        ans: "D",
        exp: "Geometric sum with a = 2: (1 − 2^{n+1}) / (1 − 2) = 2^{n+1} − 1. 2^n − 1 is the sum that stops at i = n − 1.",
        ar: "متتالية هندسية أساسها 2. انتبه للحد الأخير: لو توقف الجمع عند n ناقص 1 لكان الناتج 2^n − 1.",
        src: "p. 3"
      },
      {
        n: "2",
        q: "The sum ∑_{i=1}^{n−1} i equals to",
        options: { A: "(n − 1)² / 2", B: "n(n + 1) / 2", C: "n² / 2", D: "n(n − 1) / 2" },
        ans: "D",
        exp: "Put n − 1 in place of n in (n/2)(1 + n). The choice n(n + 1)/2 is the trap: it is the sum up to n.",
        ar: "القانون المعروف ينتهي عند n، وهنا الجمع ينتهي عند n ناقص 1، فنعوض بها في القانون.",
        src: "p. 3"
      },
      {
        n: "3",
        q: "The result of the following algorithm if n = 10 is",
        codeTitle: "SumLoop",
        code: "Algorithm SumLoop(n)\ns ← 0\nfor i ← 1 to n do\n    s ← s + 2 * i\nreturn s",
        options: { A: "55", B: "110", C: "90", D: "100" },
        ans: "B",
        exp: "s = 2 ∑_{i=1}^{10} i = 2 · 55 = 110. 55 forgets the factor 2, and 90 stops the loop at i = 9.",
        ar: "الحلقة تجمع ضعف كل عدد من 1 إلى 10، أي ضعف 55.",
        src: "p. 3"
      },
      {
        n: "4",
        q: "log₄ 64 equals to",
        options: { A: "16", B: "4", C: "3", D: "6" },
        ans: "C",
        exp: "64 = 4³. 6 is log₂ 64, and 16 is 64/4.",
        ar: "اللوغاريتم هو الأس: 4 أس 3 يساوي 64.",
        src: "p. 3"
      },
      {
        n: "5",
        q: "The expression 2 lg n + lg 4 equals to",
        options: { A: "8 lg n", B: "lg(8n)", C: "lg(4n²)", D: "lg(n² + 4)" },
        ans: "C",
        exp: "The coefficient becomes an exponent, 2 lg n = lg n², and a sum of logs is the log of a product.",
        ar: "المعامل يصبح أسًّا، وجمع اللوغاريتمات يصبح ضربًا داخل اللوغاريتم، وليس جمعًا.",
        src: "p. 3"
      },
      {
        n: "6",
        q: "If lg n = 12, then log₈ n equals to",
        options: { A: "9", B: "4", C: "36", D: "1.5" },
        ans: "B",
        exp: "Change of base: log₈ n = lg n / lg 8 = 12 / 3 = 4. 36 multiplies instead of dividing.",
        ar: "نقسم على لوغاريتم الأساس الجديد: 12 على 3.",
        src: "p. 3"
      },
      {
        n: "7",
        q: "The value of ⌊lg 100⌋ + ⌈lg 100⌉ is",
        options: { A: "13", B: "12", C: "100", D: "14" },
        ans: "A",
        exp: "2⁶ = 64 < 100 < 128 = 2⁷, so lg 100 is between 6 and 7. The floor is 6 and the ceiling is 7.",
        ar: "قيمة اللوغاريتم بين 6 و 7، فالتقريب للأسفل 6 وللأعلى 7.",
        src: "pp. 3-4"
      },
      {
        n: "8",
        q: "The floor and ceiling functions are used to convert",
        options: {
          A: "integer-valued functions into real-valued functions",
          B: "exponential functions into linear functions",
          C: "recursive functions into iterative functions",
          D: "real-valued functions into integer-valued functions"
        },
        ans: "D",
        exp: "⌊x⌋ and ⌈x⌉ take a real x and always give an integer.",
        ar: "الدالتان تأخذان عددًا حقيقيًّا وتعطيان عددًا صحيحًا.",
        src: "p. 4"
      },
      {
        n: "9",
        q: 'One input on which an algorithm gives a wrong output is enough to disprove "the algorithm is always correct". This justification is',
        options: {
          A: "by contrapositive",
          B: "by example (a counterexample)",
          C: "by linearity of expectation",
          D: "by induction"
        },
        ans: "B",
        exp: 'A single concrete case breaks an "always" claim. Induction is for proving a claim for every n.',
        ar: "مثال واحد مخالف يكفي لإسقاط ادعاء عام، لكن لا يكفي مثال واحد لإثباته.",
        src: "p. 4"
      },
      {
        n: "10",
        q: "In a proof by induction, the inductive step for n > k shows that",
        options: {
          A: "if q(i) is true for all i < n, then q(n) is true",
          B: "q(n) is false for some n",
          C: "q(n) is true for n = 1",
          D: "if q(n) is true, then q(1) is true"
        },
        ans: "A",
        exp: '"q(n) is true for n = 1" is the base case, not the step. The step links each n to the smaller ones.',
        ar: "خطوة الاستقراء تربط كل حالة بالحالات الأصغر منها. أما إثبات الحالة الأولى فهو حالة الأساس.",
        src: "pp. 4-5"
      },
      {
        n: "11",
        q: "The result of the following recursive algorithm if n = 6 is",
        codeTitle: "F",
        code: "Algorithm F(n)\nif n ≤ 2 then\n    return n\nreturn F(n − 1) + F(n − 2)",
        options: { A: "8", B: "21", C: "64", D: "13" },
        ans: "D",
        exp: "The values are 1, 2, 3, 5, 8, 13. 8 is F(5), and 64 is only the upper bound 2⁶ from the proof F(n) < 2^n.",
        ar: "هذه النسخة تبدأ بـ 1 ثم 2، فالقيمة السادسة 13 وليست 8.",
        src: "p. 5"
      },
      {
        n: "12",
        q: "A fair coin is flipped five times. The probability that all the flips show the same face is",
        options: { A: "1/32", B: "1/5", C: "2/5", D: "1/16" },
        ans: "D",
        exp: "The sample space has 2⁵ = 32 outcomes, and two of them (all heads, all tails) fit: 2/32 = 1/16. 1/32 counts only one face.",
        ar: "عدد النواتج 32، والمطلوب ناتجان: كلها صورة أو كلها كتابة.",
        src: "pp. 6-7"
      },
      {
        n: "13",
        q: "A and B are disjoint events with Pr(A) = 0.3 and Pr(B) = 0.4. Then Pr(A ∪ B) is",
        options: { A: "0.12", B: "0.75", C: "0.7", D: "0.1" },
        ans: "C",
        exp: "For A ∩ B = ∅ the probabilities add. 0.12 is the product, which gives Pr(A ∩ B) for independent events.",
        ar: "لو الحدثان لا يجتمعان نجمع الاحتمالين. الضرب للأحداث المستقلة وللتقاطع فقط.",
        src: "pp. 6-7"
      },
      {
        n: "14",
        q: "Two fair dice are rolled. A: the sum is 8. B: the first die is 2. Then Pr(A | B) is",
        options: { A: "1/3", B: "1/6", C: "5/36", D: "1/36" },
        ans: "B",
        exp: "Pr(A ∩ B) = 1/36 (only 2 then 6) and Pr(B) = 1/6, so the ratio is 1/6. 5/36 is Pr(A) with no condition.",
        ar: "بعد معرفة أن الأول 2 نحتاج أن يكون الثاني 6 فقط، واحتماله سدس.",
        src: "p. 7"
      },
      {
        n: "15",
        q: "A random variable X takes 0, 2, 6 with probabilities 1/4, 1/2, 1/4. Then E(X) is",
        options: { A: "2.5", B: "2", C: "8/3", D: "4" },
        ans: "A",
        exp: "0·(1/4) + 2·(1/2) + 6·(1/4) = 2.5. 8/3 is the plain average, which ignores the probabilities.",
        ar: "نضرب كل قيمة في احتمالها ثم نجمع. المتوسط العادي خطأ لأن الاحتمالات غير متساوية.",
        src: "p. 7"
      },
      {
        n: "16",
        q: "E(X) = 3, E(Y) = 5, and X, Y are not independent. Which statement is guaranteed?",
        options: { A: "both of them", B: "non of the answers", C: "E(X + Y) = 8", D: "E(XY) = 15" },
        ans: "C",
        exp: "Linearity holds for any two random variables. The product rule E(XY) = E(X)E(Y) is stated only for independent ones.",
        ar: "قاعدة الجمع صحيحة دائمًا، أما قاعدة الضرب فتحتاج إلى الاستقلال.",
        src: "pp. 7-8"
      },
      {
        n: "17",
        q: "The queue Q[1..8] has head[Q] = 8. After one DEQUEUE(Q), head[Q] equals to",
        options: { A: "7", B: "8", C: "1", D: "9" },
        ans: "C",
        exp: "head[Q] = length[Q], so the head wraps around to 1. 9 is outside the array.",
        ar: "المصفوفة دائرية: بعد آخر خانة نرجع إلى الخانة الأولى.",
        src: "p. 9"
      },
      {
        n: "18",
        q: "The values 1, 2, 3, 4 are inserted in this order into an empty stack and an empty queue. Two elements are then deleted from each. The next deletion returns",
        options: {
          A: "2 from the stack and 3 from the queue",
          B: "3 from the stack and 2 from the queue",
          C: "2 from both",
          D: "3 from both"
        },
        ans: "A",
        exp: "The stack (LIFO) gave 4, 3, so 2 is next. The queue (FIFO) gave 1, 2, so 3 is next.",
        ar: "المكدس يخرج الأحدث أولًا، والطابور يخرج الأقدم أولًا.",
        src: "pp. 8-9"
      },
      {
        n: "19",
        q: "Given a pointer to an element of a doubly linked list of n elements, the time complexity of LIST-DELETE is",
        options: { A: "O(1)", B: "O(lg n)", C: "O(n)", D: "O(n²)" },
        ans: "A",
        exp: "Only a few pointers change. O(n) is the cost when only the key is given, because LIST-SEARCH must run first.",
        ar: "معنا مؤشر للعنصر فنغير مؤشرات قليلة فقط. لو معنا المفتاح فقط نحتاج إلى بحث خطي.",
        src: "p. 10"
      },
      {
        n: "20",
        q: "The left-child, right-sibling representation of a rooted tree with n nodes needs a space of",
        options: {
          A: "O(nk), where k is the maximum number of children",
          B: "O(n)",
          C: "O(n lg n)",
          D: "O(n²)"
        },
        ans: "B",
        exp: "Each node stores a fixed number of pointers, whatever its number of children. O(nk) is the cost of child1 ... childk, which wastes memory.",
        ar: "كل عقدة تحفظ عددًا ثابتًا من المؤشرات مهما كان عدد أبنائها، فالمساحة خطية.",
        src: "pp. 11-12"
      }
    ]
  },
  {
    id: "ch2",
    group: "sayed",
    groupTitle: "Exam-Style — د. سيد",
    title: "Chapter 2: Sort of Algorithms",
    shortTitle: "Ch 2: Sort of Algorithms",
    subtitle: "20 سؤال • ص 5 (الأسئلة) | ص 30–35 (الحلول)",
    questions: [
      {
        n: "1",
        q: "Give a big-Oh characterization, in terms of n, of the running time of the Loop2 method shown",
        codeTitle: "Loop2",
        code: "Algorithm Loop2(A, n)\nm ← 0\nfor j ← 1 to n do\n    for k ← j to n do\n        if A[k] > m then\n            m ← A[k]\nreturn m",
        options: { A: "O(n lg n)", B: "O(n³)", C: "O(n²)", D: "O(n)" },
        ans: "C",
        exp: "The inner loop runs n, n − 1, ..., 1 times, a total of n(n + 1)/2. Starting at j only halves the work, so it stays quadratic.",
        ar: "الحلقة الداخلية تقصر كل مرة، لكن المجموع ما زال تربيعيًا.",
        src: "pp. 13-15"
      },
      {
        n: "2",
        q: "For n = 8, the value of s returned by the following algorithm is",
        codeTitle: "Loop3",
        code: "Algorithm Loop3(n)\ns ← 0\nfor j ← 1 to n do\n    for k ← j to n do\n        s ← s + 1\nreturn s",
        options: { A: "64", B: "72", C: "36", D: "28" },
        ans: "C",
        exp: "This counts the subarrays A[j:k]: 8 + 7 + ... + 1 = (8·9)/2 = 36. 28 is (8·7)/2, which would need k to start at j + 1.",
        ar: "العدد هو مجموع الأعداد من 1 إلى 8. لو بدأت الحلقة الداخلية بعد j بواحد لكان الناتج 28.",
        src: "pp. 13-15"
      },
      {
        n: "3",
        q: "Given the array A = (−2, 5, −1, 3, −6, 4), MaxsubFastest(A) returns",
        options: { A: "7", B: "5", C: "3", D: "8" },
        ans: "A",
        exp: "M_t = 0, 5, 4, 7, 1, 5, from the subarray 5, −1, 3. 8 skips the −1, but a subarray must be contiguous. 3 is the sum of the whole array.",
        ar: "المجموعة الجزئية يجب أن تكون متصلة، فلا يمكن القفز فوق العدد السالب.",
        src: "pp. 15-16"
      },
      {
        n: "4",
        q: "The prefix sums of an array are S₀..S₅ = 0, 3, 1, 6, 10, 8. The subarray sum s_{2,4} equals to",
        options: { A: "9", B: "4", C: "10", D: "7" },
        ans: "D",
        exp: "s_{2,4} = S₄ − S₁ = 10 − 3 = 7. Subtracting S₂ gives 9, which leaves out A[2]. That is the common mistake.",
        ar: "نطرح المجموع الذي يسبق البداية، أي ذو الرقم 1 وليس 2.",
        src: "pp. 14-15"
      },
      {
        n: "5",
        q: "ArrayMax(A, n) performs exactly 5n primitive operations when",
        options: {
          A: "the last element is the maximum",
          B: "all the elements are distinct",
          C: "the first element is the maximum",
          D: "the elements are in increasing order"
        },
        ans: "C",
        exp: "The best case needs cMax never to be reassigned, so A[0] must be the maximum. Increasing order gives the worst case, 7n − 2.",
        ar: "أفضل حالة عندما لا يتغير المتغير أبدًا، أي أن أول عنصر هو الأكبر.",
        src: "pp. 19-20"
      },
      {
        n: "6",
        q: "For n = 20, the difference between the worst case and the best case of ArrayMax, in primitive operations, is",
        options: { A: "38", B: "19", C: "138", D: "40" },
        ans: "A",
        exp: "(7n − 2) − 5n = 2n − 2 = 38. This is 2 extra operations in each of the n − 1 = 19 iterations. 138 is the worst case itself.",
        ar: "الفرق عمليتان في كل دورة، وعدد الدورات 19.",
        src: "pp. 19-20"
      },
      {
        n: "7",
        q: "In the RAM model, the time to read the memory cell number n is",
        options: { A: "O(n)", B: "O(1)", C: "O(lg n)", D: "depends on the previous cell read" },
        ans: "B",
        exp: "The CPU reaches an arbitrary cell with one primitive operation, so the address does not matter.",
        ar: "كل خانات الذاكرة لها نفس وقت الوصول مهما كان رقمها.",
        src: "p. 18"
      },
      {
        n: "8",
        q: "In the analysis of INSERTION-SORT, for an already sorted array the while test runs t_j times for each j, where t_j equals to",
        options: { A: "j − 1", B: "j", C: "0", D: "1" },
        ans: "D",
        exp: "The test runs once and fails at once. 0 would mean that it is never evaluated. t_j = j is the worst case (reverse order).",
        ar: "الشرط يُختبر مرة واحدة ويفشل فورًا، فالقيمة 1 وليست صفرًا.",
        src: "p. 22"
      },
      {
        n: "9",
        q: "The number of inversions in the array (5, 2, 4, 1) is",
        options: { A: "3", B: "4", C: "5", D: "6" },
        ans: "C",
        exp: "(5,2), (5,4), (5,1), (2,1), (4,1). Only (2,4) is in order, and there are (4·3)/2 = 6 pairs in total.",
        ar: "نعد كل زوج يأتي فيه الأكبر قبل الأصغر. الزوج الوحيد السليم هو 2 ثم 4.",
        src: "p. 21"
      },
      {
        n: "10",
        q: "The shown recursive relation is defined by",
        codeTitle: "recSum",
        code: "Algorithm recSum(A, n)\nInput: An array A of integer items and n = length[A]\nif n = 1 then\n    return A[0]\nreturn recSum(A, n − 1) + A[n − 1]",
        options: {
          A: "T(n) = T(n − 1) + O(n)",
          B: "T(n) = T(n − 1) + O(1)",
          C: "T(n) = 2T(n − 1) + O(1)",
          D: "T(n) = T(n/2) + O(1)"
        },
        ans: "B",
        exp: "One recursive call on n − 1 elements, then a constant amount of work (one index, one addition). The solution is linear, as for recursiveMax.",
        ar: "استدعاء واحد بحجم أقل بواحد، وبعده عملية جمع واحدة وقتها ثابت.",
        src: "p. 24"
      },
      {
        n: "11",
        q: "The array A = [3, 7, 11, 15, 19, 23, 27, 31, 35, 39, 43] has indices 1 to 11. Which numbers are compared against 27 when binary search looks for 27?",
        options: { A: "{23, 35, 27}", B: "{23, 27}", C: "{19, 35, 27}", D: "{23, 31, 27}" },
        ans: "A",
        exp: "mid = 6: 23. Then 7..11, mid = 9: 35. Then 7..8, mid = ⌊7.5⌋ = 7: 27. In 7..11 the middle is 9, not 8.",
        ar: "نحسب الوسط في كل مرة ونقربه للأسفل: الخانات 6 ثم 9 ثم 7.",
        src: "pp. 25-28"
      },
      {
        n: "12",
        q: "The maximum number of elements compared by binary search in a sorted array of 32 elements is",
        options: { A: "16", B: "6", C: "5", D: "32" },
        ans: "B",
        exp: "⌊lg 32⌋ + 1 = 5 + 1 = 6. Forgetting the +1 gives 5.",
        ar: "القانون هو أرضية اللوغاريتم زائد واحد، ومن ينسى الواحد يختار 5.",
        src: "pp. 27-28"
      },
      {
        n: "13",
        q: "The recurrence of the binary search algorithm is",
        options: {
          A: "T(n) = T(n/2) + O(1)",
          B: "T(n) = T(n/2) + O(n)",
          C: "T(n) = T(n − 1) + O(1)",
          D: "T(n) = 2T(n/2) + O(1)"
        },
        ans: "A",
        exp: "The key can be in only one half, so there is one recursive call, plus a constant number of comparisons. The solution is O(lg n).",
        ar: "نكمل في نصف واحد فقط، لذلك يوجد استدعاء واحد وليس اثنين.",
        src: "pp. 27-28"
      },
      {
        n: "14",
        q: "The result of the following recursive algorithm if a = 90 and b = 54 is",
        codeTitle: "EuclidGCD",
        code: "Algorithm EuclidGCD(a, b)\nInput: Nonnegative integers a and b\nif b = 0 then\n    return a\nreturn EuclidGCD(b, a mod b)",
        options: { A: "6", B: "18", C: "36", D: "9" },
        ans: "B",
        exp: "(90, 54), (54, 36), (36, 18), (18, 0), so it returns 18. 9 and 6 divide both numbers, but they are not the greatest.",
        ar: "نتابع القسمة حتى يصبح الباقي صفرًا، والعدد المتبقي هو القاسم المشترك الأكبر.",
        src: "pp. 28-30"
      },
      {
        n: "15",
        q: "The number of calls made by EuclidGCD(21, 13), counting the first call, is",
        options: { A: "8", B: "2", C: "6", D: "7" },
        ans: "D",
        exp: "(21,13), (13,8), (8,5), (5,3), (3,2), (2,1), (1,0). The last call, with b = 0, also counts.",
        ar: "لا تنسَ الاستدعاء الأخير الذي يكون فيه الباقي صفرًا.",
        src: "pp. 28-30"
      },
      {
        n: "16",
        q: "The while loop of BruteForceGCD(40, 24) is executed",
        options: { A: "64 times", B: "24 times", C: "8 times", D: "40 times" },
        ans: "B",
        exp: "The loop continues while i ≤ a and i ≤ b, so it runs min(a, b) = 24 times. 8 is the answer returned, not the number of iterations.",
        ar: "الحلقة تتوقف عند العدد الأصغر، حتى لو وجدنا القاسم الأكبر قبل ذلك.",
        src: "pp. 28-29"
      },
      {
        n: "17",
        q: "The number of arithmetic operations of Euclid's algorithm for gcd(a, b) is",
        options: { A: "O(min(a, b))", B: "O(max(a, b))", C: "O(ab)", D: "O(lg max(a, b))" },
        ans: "D",
        exp: "The first argument drops below half after every two calls, so the number of calls is logarithmic. O(min(a, b)) belongs to the brute-force version.",
        ar: "القيمة تنخفض إلى أقل من النصف كل استدعاءين، فالعدد لوغاريتمي.",
        src: "p. 30"
      },
      {
        n: "18",
        q: "On searching a text of length N for a pattern of length M that does not occur, the worst-case time of SimpleTextSearch is",
        options: { A: "O(N + M)", B: "O(N lg M)", C: "O(M(N − M + 1))", D: "O(M)" },
        ans: "C",
        exp: "There are N − M + 1 starting positions, with up to M letter comparisons each. O(M) is the best case: the pattern is found at the start.",
        ar: "عدد المواضع الممكنة مضروبًا في طول الكلمة. أفضل حالة أن تكون الكلمة في أول النص.",
        src: "pp. 30-31"
      },
      {
        n: "19",
        q: "A is a 3 × 5 matrix and B is a 5 × 4 matrix. The number of multiplications needed to compute AB from the definition is",
        options: { A: "100", B: "75", C: "12", D: "60" },
        ans: "D",
        exp: "The product has 3 · 4 = 12 entries, and each needs 5 multiplications: 12 · 5 = 60. 12 is only the number of entries.",
        ar: "عدد عناصر الناتج 12، وكل عنصر يحتاج إلى 5 عمليات ضرب.",
        src: "pp. 31-32"
      },
      {
        n: "20",
        q: "The recurrence c_n = 8 c_{n/2} + n² of the divide-and-conquer matrix product is determined by",
        options: { A: "Θ(n³)", B: "Θ(n² lg n)", C: "Θ(n⁴)", D: "Θ(n²)" },
        ans: "A",
        exp: "n^{log₂ 8} = n³ dominates n². So this version is not better than the three nested loops.",
        ar: "التقسيم وحده لم يحسّن الوقت، لأن عدد الضربات الفرعية ما زال 8.",
        src: "p. 33"
      }
    ]
  },
  {
    id: "ch3",
    group: "sayed",
    groupTitle: "Exam-Style — د. سيد",
    title: "Chapter 3: Growth Functions of Algorithms",
    shortTitle: "Ch 3: Growth Functions",
    subtitle: "20 سؤال • ص 7 (الأسئلة) | ص 35–39 (الحلول)",
    questions: [
      {
        n: "1",
        q: "Give a big-Theta characterization of f(n) = 5n² + 20n lg n + 100",
        options: { A: "Θ(n³)", B: "Θ(n lg n)", C: "Θ(n² lg n)", D: "Θ(n²)" },
        ans: "D",
        exp: "Keep the fastest-growing term and drop its coefficient. n lg n grows slower than n², whatever the constant 20.",
        ar: "نأخذ الحد الأسرع نموًّا فقط، ونتجاهل الثوابت والحدود الأصغر.",
        src: "pp. 38-40"
      },
      {
        n: "2",
        q: "Algorithm A uses 4n lg n operations, while algorithm B uses n² operations. The smallest power of 2, n₀, such that A is not worse than B for all n ≥ n₀ is",
        options: { A: "4", B: "8", C: "32", D: "16" },
        ans: "D",
        exp: "At n = 16: 4 · 16 · 4 = 256 = 16², and beyond it A stays below. At n = 8: 96 > 64, so B is still better.",
        ar: "نعوض بقيم من قوى 2. عند 16 يتساويان، وبعدها يتفوق الأول.",
        src: "pp. 45-46"
      },
      {
        n: "3",
        q: "To show that 3n + 5 = O(n) with the constant c = 4, the smallest possible n₀ is",
        options: { A: "8", B: "4", C: "5", D: "1" },
        ans: "C",
        exp: "3n + 5 ≤ 4n means n ≥ 5. With c = 8 the inequality holds from n₀ = 1: a larger c allows a smaller n₀.",
        ar: "نحل المتباينة لنعرف من أين تبدأ. اختيار ثابت أكبر يجعل البداية أبكر.",
        src: "pp. 36-37"
      },
      {
        n: "4",
        q: "In the proof of (1/2)n² − 3n = Θ(n²), if we choose c₁ = 1/8, the left inequality holds for all n ≥",
        options: { A: "8", B: "7", C: "6", D: "24" },
        ans: "A",
        exp: "1/8 ≤ 1/2 − 3/n gives 3/n ≤ 3/8, so n ≥ 8. The value 7 goes with the notes' choice c₁ = 1/14.",
        ar: "كل اختيار للثابت له بداية مختلفة. الرقم 7 خاص بالثابت المستخدم في المذكرة.",
        src: "pp. 37-38"
      },
      {
        n: "5",
        q: "The bound lg n! = O(n lg n) holds because",
        options: {
          A: "lg n! has only lg n terms",
          B: "n! is equal to n^n",
          C: "each of the n terms is at least lg n",
          D: "each of the n terms lg 1, ..., lg n is at most lg n"
        },
        ans: "D",
        exp: "lg n! = lg n + ... + lg 1 ≤ n lg n. The lower bound Ω(n lg n) is different: it keeps only the larger half of the terms.",
        ar: "اللوغاريتم يحول الضرب إلى جمع فيه n من الحدود، وكل حد لا يزيد عن أكبرها.",
        src: "p. 43"
      },
      {
        n: "6",
        q: "Which of the following functions provides the minimum asymptotic complexity",
        options: { A: "O(n lg n)", B: "O(n)", C: "O(√n)", D: "O(lg² n)" },
        ans: "D",
        exp: "A power of a logarithm grows slower than any of these powers of n. For small n, lg² n can be larger than √n, but asymptotically it is smaller.",
        ar: "مربع اللوغاريتم أبطأ من الجذر على المدى البعيد، حتى لو كان أكبر منه في القيم الصغيرة.",
        src: "pp. 45-46"
      },
      {
        n: "7",
        q: "Give a big-Oh characterization, in terms of n, of the running time of the Loop4 method shown",
        codeTitle: "Loop4",
        code: "Algorithm Loop4(n)\ns ← 0\nfor i ← 1 to n do\n    for j ← 1 to n * n do\n        s ← s + 1\nfor k ← 1 to n do\n    s ← s + k",
        options: { A: "O(n³ lg n)", B: "O(n³)", C: "O(n⁴)", D: "O(n²)" },
        ans: "B",
        exp: "The nested loops do n · n² = n³ steps and the last loop adds n. n³ + n = O(n³), because loops in sequence add and nested loops multiply.",
        ar: "الحلقات المتداخلة تُضرب والمتتالية تُجمع. الحد الأكبر هو الذي يبقى.",
        src: "pp. 40-43"
      },
      {
        n: "8",
        q: "If f(n) = O(n²) and f(n) = Ω(n²), then f(n) is",
        options: { A: "Θ(n⁴)", B: "Θ(n²)", C: "o(n²)", D: "ω(n²)" },
        ans: "B",
        exp: "An upper bound and a lower bound of the same order give a tight bound. o and ω are strict, so neither can hold here.",
        ar: "حد أعلى وحد أدنى من نفس الرتبة يعنيان حدًّا محكمًا.",
        src: "p. 40"
      },
      {
        n: "9",
        q: "The function f(n) = 12n² + 6n is",
        options: { A: "o(n³) and ω(n²)", B: "o(n²) and ω(n)", C: "o(n³) and ω(n)", D: "o(n) and ω(n³)" },
        ans: "C",
        exp: "It is strictly slower than n³ and strictly faster than n. It is Θ(n²), so it is neither o(n²) nor ω(n²).",
        ar: "العلاقتان الصغيرتان تعنيان أقل تمامًا أو أكبر تمامًا، فلا تصلحان مع نفس الرتبة.",
        src: "pp. 44-45"
      },
      {
        n: "10",
        q: "If lim_{n→∞} f(n)/g(n) = 0, then",
        options: { A: "f(n) is Ω(g(n))", B: "f(n) is Θ(g(n))", C: "f(n) is ω(g(n))", D: "f(n) is o(g(n))" },
        ans: "D",
        exp: "This is the limit form of little-oh: f becomes negligible next to g. A positive constant limit would give Θ.",
        ar: "النهاية صفر تعني أن الدالة الأولى تصبح مهملة أمام الثانية.",
        src: "pp. 44-45"
      },
      {
        n: "11",
        q: "(1 + 2 + ... + m)(1 + 2 + ... + n) is",
        options: { A: "O(m + n)", B: "O(m² + n²)", C: "O(m²n²)", D: "O(mn)" },
        ans: "C",
        exp: "The product is [m(m + 1)/2] · [n(n + 1)/2]. O(mn) counts the terms, not their values.",
        ar: "كل قوس تربيعي في متغيره، والقوسان مضروبان.",
        src: "p. 44"
      },
      {
        n: "12",
        q: "The function f(n) = (2n + 1)³ is",
        options: { A: "Θ(n³)", B: "Θ(n)", C: "Θ(8^n)", D: "Θ(n⁴)" },
        ans: "A",
        exp: "Expanded, it is a nonnegative polynomial of degree 3 with leading term 8n³. The 8 is only a constant factor.",
        ar: "كثيرة حدود من الدرجة الثالثة، والعدد 8 مجرد معامل ثابت.",
        src: "pp. 40-42"
      },
      {
        n: "13",
        q: "An algorithm takes exactly cn² time and needs 3 seconds for some input size. For an input twice as large it needs",
        options: { A: "12 seconds", B: "24 seconds", C: "6 seconds", D: "9 seconds" },
        ans: "A",
        exp: "c(2n)² = 4cn², so 4 · 3 = 12. 6 would be linear growth, and 24 would be cubic.",
        ar: "مضاعفة الحجم تضرب الوقت التربيعي في 4.",
        src: "pp. 34-35, 45"
      },
      {
        n: "14",
        q: "By the formal definitions, if f(n) = Θ(n²), which statement is also always true?",
        options: { A: "f(n) = O(n³)", B: "f(n) = o(n²)", C: "f(n) = Θ(n³)", D: "f(n) = ω(n²)" },
        ans: "A",
        exp: "O is only an upper bound, and it does not have to be tight. Θ(n³) needs a matching lower bound, which fails.",
        ar: "الحد الأعلى يمكن أن يكون أكبر من الحقيقي ويظل صحيحًا.",
        src: "pp. 39-40"
      },
      {
        n: "15",
        q: "In T(n) = 2T(n/2) + Θ(n), the term Θ(n) stands for",
        options: {
          A: "the number of recursive calls",
          B: "some anonymous function that belongs to Θ(n)",
          C: "the time of the two subproblems",
          D: "the exact value n"
        },
        ans: "B",
        exp: "The notation inside a formula hides a function we do not need to name, with all its lower-order terms. The subproblems are in 2T(n/2).",
        ar: "الرمز هنا بديل عن دالة لا نهتم باسمها، وليس عن القيمة n نفسها.",
        src: "pp. 40-41"
      },
      {
        n: "16",
        q: "The set Θ(g(n)) is empty when",
        options: {
          A: "g(n) grows faster than 2^n",
          B: "g(n) has lower-order terms",
          C: "g(n) is not asymptotically nonnegative",
          D: "g(n) is a constant function"
        },
        ans: "C",
        exp: "Every member must satisfy 0 ≤ c₁g(n) for all large n. If g(n) keeps taking negative values, no function can satisfy it.",
        ar: "التعريف يشترط قيمًا غير سالبة. لو كانت الدالة سالبة فلا يوجد أي عضو في المجموعة.",
        src: "p. 37"
      },
      {
        n: "17",
        q: "Using lg n < n for n > 1, the proof of 2n + 3 lg n = O(n) gives the constant c equal to",
        options: { A: "6", B: "5", C: "3", D: "2" },
        ans: "B",
        exp: "2n + 3 lg n < 2n + 3n = 5n. We add the two coefficients; multiplying them gives 6.",
        ar: "نستبدل اللوغاريتم بـ n ثم نجمع المعاملين.",
        src: "p. 43"
      },
      {
        n: "18",
        q: "The actual time of an operation is 3, and the potential changes from 2 to 7. Its amortized time is",
        options: { A: "5", B: "8", C: "−2", D: "10" },
        ans: "B",
        exp: "t̂_i = t_i + Φ_i − Φ_{i−1} = 3 + 7 − 2 = 8. −2 subtracts the change instead of adding it.",
        ar: "الوقت المستهلك يساوي الفعلي زائد الزيادة في الطاقة المخزنة.",
        src: "pp. 46-48"
      },
      {
        n: "19",
        q: "A sequence of operations has total actual time 30, with Φ₀ = 2 and Φ_n = 9. The total amortized time is",
        options: { A: "37", B: "23", C: "41", D: "30" },
        ans: "A",
        exp: "T = T̂ + Φ₀ − Φ_n, so T̂ = 30 − 2 + 9 = 37. Since Φ_n ≥ Φ₀, it is an upper bound on the actual time.",
        ar: "الطاقة زادت بمقدار 7، فالإجمالي المستهلك أكبر من الفعلي بـ 7.",
        src: "pp. 47-48"
      },
      {
        n: "20",
        q: "Algorithm A (Θ(n)) runs on a slow computer and algorithm B (Θ(n²)) runs on a computer 1000 times faster. For sufficiently large n",
        options: {
          A: "B is faster",
          B: "both take the same time",
          C: "A is faster",
          D: "it depends on the programming language"
        },
        ans: "C",
        exp: "The hardware speedup is only a constant factor. n is o(n²), so beyond some n algorithm A always wins.",
        ar: "سرعة الجهاز مجرد ثابت، ولا تعوّض خوارزمية نموها أسرع.",
        src: "pp. 45-46"
      }
    ]
  },
  {
    id: "ch4",
    group: "sayed",
    groupTitle: "Exam-Style — د. سيد",
    title: "Chapter 4: Recurrences and the Master Theorem",
    shortTitle: "Ch 4: Recurrences",
    subtitle: "20 سؤال • ص 10 (الأسئلة) | ص 39–43 (الحلول)",
    questions: [
      {
        n: "1",
        q: "The Recurrence T(n) = 3T(n/9) + √n for n > 1 and O(1) otherwise, is determined by",
        options: { A: "Θ(√n)", B: "Θ(n)", C: "Θ(√n lg n)", D: "Θ(lg n)" },
        ans: "C",
        exp: "n^{log₉ 3} = n^{1/2} = √n, the same as f(n). This is case 2 with k = 0, so a lg n factor is added.",
        ar: "الدالة تساوي الدالة الخاصة تمامًا، فهي الحالة الثانية ونضيف لوغاريتمًا.",
        src: "pp. 62-63"
      },
      {
        n: "2",
        q: "The Recurrence T(n) = 5T(n/2) + n² for n > 1 and O(1) otherwise, is determined by",
        options: { A: "Θ(n² lg n)", B: "Θ(n⁵)", C: "Θ(n²)", D: "Θ(n^{lg 5})" },
        ans: "D",
        exp: "n^{log₂ 5} ≈ n^{2.32} is polynomially larger than n²: case 1. With a = 4 it would be case 2, and that gives n² lg n.",
        ar: "الأس 2.32 أكبر من 2، فالدالة الخاصة هي التي تحكم.",
        src: "pp. 62-63"
      },
      {
        n: "3",
        q: "The Recurrence T(n) = 3T(n/3) + n lg n for n > 1 and O(1) otherwise, is determined by",
        options: { A: "Θ(n lg n)", B: "Θ(n lg² n)", C: "Θ(n)", D: "Θ(n²)" },
        ans: "B",
        exp: "n^{log₃ 3} = n and f(n) = n lg¹ n: case 2 with k = 1, so the exponent of the log becomes 2. n lg n is not polynomially larger than n, so case 3 does not apply.",
        ar: "الحالة الثانية مع لوغاريتم موجود أصلًا، فيزيد أسه واحدًا.",
        src: "pp. 62-63"
      },
      {
        n: "4",
        q: "The Recurrence T(n) = 7T(n/2) + n² for n > 1 and O(1) otherwise, is determined by",
        options: { A: "Θ(n^{lg 7})", B: "Θ(n² lg n)", C: "Θ(n³)", D: "Θ(n²)" },
        ans: "A",
        exp: "log₂ 7 ≈ 2.81 > 2: case 1. With 8 subproblems instead of 7 the result is Θ(n³), as for the matrix product in Chapter 2.",
        ar: "سبع مسائل فرعية بدل ثمانٍ تعطي أسًّا أقل من 3.",
        src: "pp. 62-63"
      },
      {
        n: "5",
        q: "Consider the recurrence equation T(n) = T(√n) + O(1), then the time complexity of T(n) is (hint: substitute lg n = z)",
        options: { A: "O(lg lg n)", B: "O(√n)", C: "O(lg n lg lg n)", D: "O(lg n)" },
        ans: "A",
        exp: "S(z) = S(z/2) + O(1) = O(lg z), so T(n) = O(lg lg n). With 2T(√n) it would be O(lg n), and adding lg n to that gives O(lg n lg lg n).",
        ar: "بعد التعويض تصبح مثل البحث الثنائي في z، ثم نرجع إلى n.",
        src: "p. 64"
      },
      {
        n: "6",
        q: "Consider the following recurrence equation, defining a function T(n) = T(n − 1) + lg n for n > 1 and T(1) = 0, has time complexity",
        options: { A: "Θ(lg² n)", B: "Θ(n²)", C: "Θ(n lg n)", D: "Θ(n)" },
        ans: "C",
        exp: "Repeated substitution gives lg n + lg(n − 1) + ... + lg 2 = lg n!, and Chapter 3 shows lg n! = Θ(n lg n). The size drops by 1, not by half, so there are n terms.",
        ar: "عند التعويض المتكرر نجمع لوغاريتمات كل الأعداد، وهذا هو لوغاريتم المضروب.",
        src: "pp. 43, 55-56"
      },
      {
        n: "7",
        q: "The maximum number of comparisons needed to merge two sorted lists of 4 elements each is",
        options: { A: "7", B: "8", C: "4", D: "16" },
        ans: "A",
        exp: "Each comparison places one element, and the last element is copied without a comparison: n₁ + n₂ − 1 = 7. 8 is the number of elements copied.",
        ar: "كل مقارنة تضع عنصرًا، والعنصر الأخير يُنقل بلا مقارنة.",
        src: "pp. 51, 53"
      },
      {
        n: "8",
        q: "Given an array A of 16 elements, the running time of Merge-Sort, taken as n lg n, equals to",
        options: { A: "16", B: "32", C: "256", D: "64" },
        ans: "D",
        exp: "16 · lg 16 = 16 · 4 = 64. There are lg n levels with about n work each. 256 is n².",
        ar: "عدد المستويات 4، وكل مستوى يكلف 16.",
        src: "pp. 53-54"
      },
      {
        n: "9",
        q: "How many levels, counting the root and the leaves, does the merge-sort tree of 32 elements have?",
        options: { A: "16", B: "6", C: "32", D: "5" },
        ans: "B",
        exp: "The height is lg 32 = 5, and the levels are numbered 0 to 5. The number of levels is the height plus one.",
        ar: "الارتفاع 5، لكن المستويات تبدأ من الصفر، فعددها 6.",
        src: "pp. 53-54"
      },
      {
        n: "10",
        q: "In the merge-sort tree of n = 128 elements, depth 4 has",
        options: {
          A: "32 sequences of size 4",
          B: "16 sequences of size 8",
          C: "4 sequences of size 32",
          D: "8 sequences of size 16"
        },
        ans: "B",
        exp: 'Depth i has 2^i sequences of size n/2^i: 2⁴ = 16 and 128/16 = 8. "8 of size 16" is depth 3.',
        ar: "عند العمق 4 يوجد 16 جزءًا، وكل جزء فيه 8 عناصر.",
        src: "pp. 53-54"
      },
      {
        n: "11",
        q: "The number of leaves in the recursion tree of T(n) = 4T(n/2) + n for n = 16 is",
        options: { A: "4", B: "64", C: "256", D: "16" },
        ans: "C",
        exp: "n^{log_b a} = 16^{log₂ 4} = 16² = 256. Check: the depth is lg 16 = 4 and 4⁴ = 256.",
        ar: "كل عقدة لها 4 أبناء والعمق 4، فعدد الأوراق 4 أس 4.",
        src: "pp. 58, 62"
      },
      {
        n: "12",
        q: "In the recursion tree of T(n) = 2T(n/2) + cn², the total cost of the level at depth 2 is",
        options: { A: "cn²/2", B: "cn²", C: "cn²/16", D: "cn²/4" },
        ans: "D",
        exp: "Depth 2 has 4 nodes of cost c(n/4)² = cn²/16, so the level costs cn²/4. cn²/16 is the cost of one node only.",
        ar: "نضرب تكلفة العقدة الواحدة في عدد العقد في المستوى.",
        src: "pp. 56-59"
      },
      {
        n: "13",
        q: "In the recursion tree of T(n) = 3T(n/4) + cn², the subproblem size reaches 1 at depth",
        options: { A: "log₃ n", B: "n/4", C: "log₄ n", D: "lg n" },
        ans: "C",
        exp: "The size at depth i is n/4^i, so i = log₄ n. The depth depends on b = 4; the number of children a = 3 sets how many nodes there are.",
        ar: "العمق يحدده معامل القسمة 4، أما 3 فيحدد عدد الأبناء.",
        src: "pp. 57-58"
      },
      {
        n: "14",
        q: "If T(n) = 2T(n/2) + n for n > 1 and T(1) = 1, then T(8) equals to",
        options: { A: "64", B: "24", C: "40", D: "32" },
        ans: "D",
        exp: "T(2) = 4, T(4) = 12, T(8) = 32. This equals n lg n + n. 24 is n lg n alone and forgets the base cases.",
        ar: "نبدأ من الحالة الأساسية ونصعد. لا تنسَ تكلفة الأوراق.",
        src: "pp. 55-56"
      },
      {
        n: "15",
        q: "The time complexity of T(n) = T(n/3) + T(2n/3) + O(n) is",
        options: { A: "O(lg n)", B: "O(n lg n)", C: "O(n)", D: "O(n²)" },
        ans: "B",
        exp: "The sizes on each level add up to at most n, and the longest path has log_{3/2} n = O(lg n) levels. An unequal split still gives n lg n, as long as it is a constant proportion.",
        ar: "كل مستوى يكلف n على الأكثر، وعدد المستويات لوغاريتمي رغم عدم تساوي القسمة.",
        src: "p. 59"
      },
      {
        n: "16",
        q: "For T(n) = 2T(n/2) + bn lg n, the guess T(n) ≤ cn lg n fails because",
        options: {
          A: "the base case is not a constant",
          B: "the term bn lg n eventually exceeds the cn that is subtracted",
          C: "c must be an integer",
          D: "the recurrence has two subproblems"
        },
        ans: "B",
        exp: "Substitution gives cn lg n − cn + bn lg n, which cannot stay below cn lg n. The guess cn lg² n works.",
        ar: "التخمين أصغر من الحقيقة، لذلك نرفعه إلى مربع اللوغاريتم.",
        src: "pp. 60-61"
      },
      {
        n: "17",
        q: "The tight time complexity of T(n) = 2T(n/2) + lg n is",
        options: { A: "O(n)", B: "O(lg n)", C: "O(lg² n)", D: "O(n lg n)" },
        ans: "A",
        exp: "lg n is polynomially smaller than n^{log₂ 2} = n: case 1. The notes reach the same result with the guess c(n − lg n). O(n lg n) needs f(n) = n.",
        ar: "اللوغاريتم أصغر بكثير من n، فالأوراق هي التي تحدد الوقت.",
        src: "pp. 61-62"
      },
      {
        n: "18",
        q: "In case 3 of the master theorem for T(n) = 3T(n/4) + n², the condition af(n/b) ≤ δf(n) holds with δ equal to",
        options: { A: "3/4 only", B: "4/3", C: "3/16", D: "16/3" },
        ans: "C",
        exp: '3(n/4)² = (3/16)n². Any δ from 3/16 up to, but not including, 1 works, so "3/4 only" is wrong. Values above 1 are not allowed.',
        ar: "نحسب التعويض مباشرة، ويجب أن يكون الثابت أقل من 1.",
        src: "pp. 62-63"
      },
      {
        n: "19",
        q: "The running time of the following algorithm is",
        codeTitle: "D",
        code: "Algorithm D(n)\nif n ≤ 1 then\n    return\nD(n/2)\nD(n/2)\nfor i ← 1 to n do\n    for j ← 1 to n do\n        print(i)",
        options: { A: "O(n²)", B: "O(n² lg n)", C: "O(n³)", D: "O(n lg n)" },
        ans: "A",
        exp: "T(n) = 2T(n/2) + O(n²). n² is polynomially larger than n^{log₂ 2} = n, and 2(n/2)² = (1/2)n²: case 3. O(n lg n) would need a single loop.",
        ar: "العمل خارج الاستدعاءات تربيعي ويغلب على كل شيء، فهي الحالة الثالثة.",
        src: "pp. 62-63"
      },
      {
        n: "20",
        q: "If the merge step took only O(1) time, the recurrence of merge sort would be determined by",
        options: { A: "O(n lg n)", B: "O(1)", C: "O(lg n)", D: "O(n)" },
        ans: "D",
        exp: "T(n) = 2T(n/2) + O(1) is case 1, so T(n) = Θ(n): the cost of the n leaves. O(lg n) would need only one subproblem.",
        ar: "مسألتان فرعيتان مع عمل ثابت تعطيان وقتًا خطيًا بسبب عدد الأوراق.",
        src: "pp. 54, 62-63"
      }
    ]
  },
  {
    id: "ch5",
    group: "sayed",
    groupTitle: "Exam-Style — د. سيد",
    title: "Chapter 5: Quicksort and Selection",
    shortTitle: "Ch 5: Quicksort & Selection",
    subtitle: "20 سؤال • ص 12 (الأسئلة) | ص 43–47 (الحلول)",
    questions: [
      {
        n: "1",
        q: "For A = [5, 1, 7, 2, 8, 4], the index q returned by PARTITION(A, 1, 6) is",
        codeTitle: "PARTITION",
        code: "PARTITION(A, p, r)\nx ← A[r];  i ← p − 1\nfor j ← p to r − 1\n    if A[j] ≤ x then\n        i ← i + 1\n        exchange A[i] ↔ A[j]\nexchange A[i + 1] ↔ A[r]\nreturn i + 1",
        options: { A: "4", B: "2", C: "3", D: "6" },
        ans: "C",
        exp: "The pivot is 4. Two elements (1 and 2) are smaller, so the pivot ends at position 3. Position 2 would be i, before the final +1.",
        ar: "عدد العناصر الأصغر من المحور اثنان، فمكانه الثالث.",
        src: "pp. 67-71"
      },
      {
        n: "2",
        q: "The array A = [2, 6, 3, 9, 1, 5] after one call of the PARTITION above, with pivot 5, is",
        options: {
          A: "[1, 2, 3, 5, 6, 9]",
          B: "[2, 3, 1, 5, 6, 9]",
          C: "[2, 3, 1, 5, 9, 6]",
          D: "[2, 1, 3, 5, 6, 9]"
        },
        ans: "B",
        exp: "3 swaps with 6, 1 swaps with 6, then the pivot swaps with 9. The fully sorted array is a trap: PARTITION only separates, it does not sort each side.",
        ar: "التقسيم يفصل الأصغر عن الأكبر فقط ولا يرتب كل جانب.",
        src: "pp. 67-71"
      },
      {
        n: "3",
        q: "On partitioning a subarray of 8 elements, PARTITION compares the pivot with",
        options: { A: "7 elements", B: "3 elements", C: "8 elements", D: "28 elements" },
        ans: "A",
        exp: "The loop runs from j = p to r − 1: every element except the pivot itself. 28 is the total for a whole quicksort in the worst case.",
        ar: "المحور يُقارن بكل العناصر الأخرى ولا يُقارن بنفسه.",
        src: "pp. 69-71"
      },
      {
        n: "4",
        q: "All n elements of the array are equal and PARTITION tests A[j] ≤ x. The running time of QUICKSORT is",
        options: { A: "Θ(lg n)", B: "Θ(n)", C: "Θ(n²)", D: "Θ(n lg n)" },
        ans: "C",
        exp: "Every element goes to the left side, so the split is n − 1 and 0 at every call. This is the worst case, T(n) = T(n − 1) + Θ(n).",
        ar: "كل العناصر تذهب إلى جهة واحدة، فنقع في أسوأ حالة.",
        src: "pp. 69-72"
      },
      {
        n: "5",
        q: "On an already sorted array of n elements, INSERTION-SORT and QUICKSORT (pivot = last element) take respectively",
        options: {
          A: "O(n²) and O(n lg n)",
          B: "O(n) and O(n lg n)",
          C: "O(n²) and O(n²)",
          D: "O(n) and O(n²)"
        },
        ans: "D",
        exp: "Sorted input is the best case of insertion sort and the worst case of quicksort. O(n lg n) is quicksort's average, which does not apply here.",
        ar: "المصفوفة المرتبة أفضل حالة للأولى وأسوأ حالة للثانية.",
        src: "p. 72"
      },
      {
        n: "6",
        q: "Recurrence relation of Quick Sort Algorithm in Best Case Scenario along with its time complexity",
        options: {
          A: "T(n) = T(n − 1) + Θ(n), O(n²)",
          B: "T(n) = T(n/2) + Θ(n), O(n)",
          C: "T(n) = 2T(n/2) + Θ(n), O(n lg n)",
          D: "T(n) = 2T(n/2) + Θ(1), O(n)"
        },
        ans: "C",
        exp: "An even split gives two halves plus the Θ(n) partition: case 2 of the master theorem. One half only is the pattern of selection, not of sorting.",
        ar: "أفضل حالة هي القسمة إلى نصفين، مع تكلفة تقسيم خطية.",
        src: "p. 73"
      },
      {
        n: "7",
        q: "The height of the recursion tree of T(n) = T(n/10) + T(9n/10) + cn is",
        options: { A: "log_{10/9} n", B: "log₉ n", C: "n/10", D: "log₁₀ n" },
        ans: "A",
        exp: "The longest path follows the larger part, n → (9/10)n → ... → 1. log₁₀ n is the shortest path. Both are Θ(lg n).",
        ar: "الارتفاع هو أطول مسار، وهو الذي يتبع الجزء الأكبر.",
        src: "pp. 73-74"
      },
      {
        n: "8",
        q: "The combine step of quicksort needs no work because",
        options: {
          A: "it uses an extra array for the result",
          B: "the pivot is always the median",
          C: "the subarrays are sorted in place around the pivot",
          D: "the subarrays always have equal sizes"
        },
        ans: "C",
        exp: "Everything on the left is ≤ A[q] and everything on the right is ≥ A[q], so nothing is left to merge. The extra array belongs to merge sort.",
        ar: "كل جزء في مكانه الصحيح حول المحور، فلا يبقى شيء للدمج.",
        src: "pp. 65-66"
      },
      {
        n: "9",
        q: "In RANDOMIZED-PARTITION(A, 4, 13), the probability that a given element is chosen as the pivot is",
        options: { A: "1/10", B: "1/13", C: "1/9", D: "1/4" },
        ans: "A",
        exp: "The subarray has r − p + 1 = 13 − 4 + 1 = 10 elements, all equally likely. 1/9 forgets the +1.",
        ar: "عدد العناصر هو الفرق زائد واحد، أي 10.",
        src: "pp. 76-77"
      },
      {
        n: "10",
        q: "The expected time and the worst-case time of RANDOMIZED-QUICKSORT are respectively",
        options: {
          A: "O(n²) and Θ(n²)",
          B: "O(n lg n) and Θ(n²)",
          C: "O(n) and Θ(n²)",
          D: "O(n lg n) and Θ(n lg n)"
        },
        ans: "B",
        exp: "Random pivots make bad luck unlikely but not impossible, so the worst case does not change.",
        ar: "العشوائية تحسن المتوقع فقط، وأسوأ حالة تبقى تربيعية.",
        src: "pp. 77-80"
      },
      {
        n: "11",
        q: "For n = 10, the maximum of q² + (n − q − 1)² over 0 ≤ q ≤ n − 1 is",
        options: { A: "41", B: "45", C: "100", D: "81" },
        ans: "D",
        exp: "The maximum is at an endpoint: q = 0 or q = 9 gives 9² = 81. q = 4 gives 16 + 25 = 41, the minimum. 100 uses n in place of n − 1.",
        ar: "القيمة العظمى عند الطرفين، أي عند أسوأ تقسيم. الوسط يعطي أصغر قيمة.",
        src: "pp. 77-79"
      },
      {
        n: "12",
        q: "A call of randomized quicksort has m = 100 elements. Which sizes of L and G make it a good invocation?",
        options: { A: "10 and 89", B: "30 and 69", C: "0 and 99", D: "24 and 75" },
        ans: "B",
        exp: 'Both sizes must lie between m/4 = 25 and 3m/4 = 75. In "24 and 75" the smaller side is just below 25.',
        ar: "يجب أن يكون الجزءان معًا بين 25 و 75.",
        src: "p. 79"
      },
      {
        n: "13",
        q: "The expected number of invocations on a path of the quick-sort tree, needed to get log_{4/3} n good ones, is",
        options: { A: "2 log_{4/3} n", B: "n log_{4/3} n", C: "(1/2) log_{4/3} n", D: "log_{4/3} n" },
        ans: "A",
        exp: "A call is good with probability 1/2, like a fair coin, and k heads need 2k flips on average.",
        ar: "نصف الاستدعاءات جيد في المتوسط، فنحتاج إلى ضعف العدد.",
        src: "pp. 79-80"
      },
      {
        n: "14",
        q: "In randomized quicksort, the probability that the 2nd and the 9th smallest elements are compared is",
        options: { A: "1/8", B: "2/7", C: "1/4", D: "2/9" },
        ans: "C",
        exp: "2 / (j − i + 1) = 2 / (9 − 2 + 1) = 2/8 = 1/4. 2/7 forgets the +1, and 1/8 counts only one of the two as first pivot.",
        ar: "عدد العناصر بينهما مع الطرفين 8، ويكفي أن يُختار أحد الطرفين أولًا.",
        src: "pp. 82-83"
      },
      {
        n: "15",
        q: "Quicksort runs on the numbers 1 to 10 and the first pivot is 4. Which pair is never compared?",
        options: { A: "5 and 6", B: "4 and 9", C: "1 and 3", D: "2 and 7" },
        ans: "D",
        exp: "2 and 7 are separated by the pivot 4, so they never meet. 4 is compared with every element. The other two pairs stay on the same side.",
        ar: "العددان على جهتين مختلفتين من المحور فلا يلتقيان أبدًا.",
        src: "pp. 81-82"
      },
      {
        n: "16",
        q: "On an array of n elements, the number of calls to PARTITION during quicksort is at most",
        options: { A: "n", B: "lg n", C: "n lg n", D: "n²" },
        ans: "A",
        exp: "Each call fixes one pivot, which never appears in a later call. n² is the order of the comparisons, not of the calls.",
        ar: "كل استدعاء يثبت عنصرًا واحدًا في مكانه النهائي، فلا يزيد العدد عن n.",
        src: "p. 80"
      },
      {
        n: "17",
        q: "In RANDOMIZED-SELECT(A, 5, 12, 6), the partition returns q = 8. The next call is",
        options: {
          A: "RANDOMIZED-SELECT(A, 9, 12, 6)",
          B: "RANDOMIZED-SELECT(A, 9, 12, 2)",
          C: "RANDOMIZED-SELECT(A, 8, 12, 2)",
          D: "RANDOMIZED-SELECT(A, 5, 7, 6)"
        },
        ans: "B",
        exp: "k = q − p + 1 = 4 and i = 6 > 4, so go to the high side with i − k = 2. The pivot at 8 is excluded, and the rank must be reduced.",
        ar: "ننتقل إلى الجزء الأكبر، ونطرح العناصر الأربعة التي عرفنا أنها أصغر.",
        src: "pp. 83-84"
      },
      {
        n: "18",
        q: "If RANDOMIZED-SELECT always got the median as pivot, its recurrence would be",
        options: {
          A: "T(n) = 2T(n/2) + O(n), so O(n lg n)",
          B: "T(n) = T(n − 1) + O(n), so O(n²)",
          C: "T(n) = T(n/2) + O(1), so O(lg n)",
          D: "T(n) = T(n/2) + O(n), so O(n)"
        },
        ans: "D",
        exp: "It recurses on one side only, after a linear partition. Two recursive calls would be quicksort, and O(1) extra work would be binary search.",
        ar: "الاختيار يكمل في جهة واحدة فقط، مع تقسيم وقته خطي.",
        src: "pp. 63, 83-84"
      },
      {
        n: "19",
        q: "The worst-case running time of RANDOMIZED-SELECT when it is used to find the minimum is",
        options: { A: "Θ(n)", B: "Θ(n lg n)", C: "Θ(lg n)", D: "Θ(n²)" },
        ans: "D",
        exp: "If the pivot is always the largest remaining element, each partition removes only one element. Θ(n) is the expected time.",
        ar: "لو كان المحور دائمًا أكبر عنصر، ننقص عنصرًا واحدًا فقط كل مرة.",
        src: "p. 85"
      },
      {
        n: "20",
        q: "The median of n unsorted elements can be found in expected time",
        options: { A: "O(n²)", B: "O(n)", C: "O(lg n)", D: "O(n lg n)" },
        ans: "B",
        exp: "The median is an order statistic, so RANDOMIZED-SELECT finds it in linear expected time. Sorting first also works, but it costs O(n lg n).",
        ar: "لا نحتاج إلى ترتيب المصفوفة كلها لنعرف العنصر الأوسط.",
        src: "p. 88"
      }
    ]
  }
);
