window.QUIZ_SETS = window.QUIZ_SETS || [];

window.QUIZ_SETS.push(
  {
    id: "quiz1",
    group: "ref",
    groupTitle: "أسئلة الدكتور والكويزات (44 سؤال)",
    title: "Quiz 1 (questions 2 to 8)",
    shortTitle: "Quiz 1 (Q2–Q8)",
    subtitle: "7 أسئلة • بدون حل ص 89–90 | محلول ص 70–72",
    questions: [
      {
        n: "2",
        q: "Suppose you are given the array A = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], and you then perform the binary search algorithm to find the number 8. Which numbers in the array A are compared against the number 8?",
        options: { A: "{7,10,8}", B: "{6,9,7,8}", C: "5, 9, 7, 8", D: "6, 10, 8" },
        ans: "B",
        exp: "Indices 1..12: mid = ⌊6.5⌋ = 6, then 7..12: ⌊9.5⌋ = 9, then 7..8: ⌊7.5⌋ = 7, then 8..8: 8. The choices with 7 or 10 round the middle up, but the lecture's algorithm uses the floor.",
        ar: "نحسب الوسط ونقربه للأسفل كل مرة: 6 ثم 9 ثم 7 ثم 8.",
        src: "Chapter 2, pp. 25-28"
      },
      {
        n: "3",
        q: "Consider the following recurrence equation, defining a function T(n) = T(n − 1) + n for n > 1 and O(1) otherwise, has time complexity",
        options: { A: "n lg(n + 1)", B: "n² − 1", C: "n(n + 1)/2", D: "n²(n − 1)/2" },
        ans: "C",
        exp: "Repeated substitution gives n + (n − 1) + ... + 2 + T(1). With T(1) = 1 this is n(n + 1)/2 = Θ(n²). n² − 1 has the right order, but not the right sum.",
        ar: "نجمع الأعداد من 1 إلى n، وهذه هي المتسلسلة الحسابية المعروفة.",
        check: "The exact form assumes T(1) = 1. The question says only O(1).",
        src: "Chapter 1, p. 3; Chapter 4, pp. 55-56"
      },
      {
        n: "4",
        status: "partly",
        q: "The result of the following recursive algorithm if a = 49 and b = 35 is",
        codeTitle: "recursiveFunc",
        code: "Algorithm recursiveFunc(a, b)\nInput Two positive integers a and b\nif (a = b) then\n    return a\nreturn recursiveFunc(min(a, b), abs(b − a))",
        options: { A: "3", B: "7", C: "9", D: "1" },
        ans: "B",
        exp: "(49, 35), (35, 14), (14, 21), (14, 7), (7, 7), so it returns 7. This is gcd(49, 35).",
        ar: "نتابع القيم خطوة بخطوة حتى يتساوى العددان، والناتج هو القاسم المشترك الأكبر.",
        note: "The lectures cover Euclid's algorithm with mod (Chapter 2, pp. 28-30), not this subtraction version. The idea: gcd(a, b) = gcd(min(a, b), |a − b|), because any number that divides both also divides their difference. Repeat until the two numbers are equal.",
        noteAr: "المحاضرة تشرح النسخة التي تستخدم باقي القسمة. هنا نستخدم الطرح: نأخذ الأصغر والفرق، ونكرر حتى يتساويا.",
        src: "Chapter 2, pp. 28-30"
      },
      {
        n: "5",
        status: "partly",
        q: "Consider the following recurrence equation, defining a function T(n) = T(n − 1) + 2^n for n > 0 has a time complexity",
        options: { A: "O(n·2^n)", B: "O(2^n)", C: "O(n lg(n))", D: "O(n³)" },
        ans: "B",
        exp: "T(n) = T(0) + 2¹ + 2² + ... + 2^n = T(0) + 2^{n+1} − 2, so T(n) = O(2^n). O(n·2^n) treats all n terms as equal to the last one. It is an upper bound, but it is not tight.",
        ar: "الحد الأخير أكبر من مجموع كل ما قبله تقريبًا، فالناتج من رتبة الحد الأخير.",
        note: "This recurrence is not solved in the lectures, but both tools are there: repeated substitution (Chapter 4) and the geometric sum (Chapter 1). Rule to remember: in T(n) = T(n − 1) + f(n), add f(1) + ... + f(n). If f is exponential, the last term decides the answer.",
        noteAr: "المعادلة نفسها غير محلولة في المحاضرات. القاعدة: نجمع قيم الدالة كلها، ولو كانت أسية فالحد الأخير هو الذي يحدد الناتج.",
        src: "Chapter 1, p. 3; Chapter 4, pp. 55-56"
      },
      {
        n: "6",
        status: "partly",
        q: "Give a big-Oh characterization, in terms of n, of the running time of the Loop1 method shown",
        codeTitle: "Loop1",
        code: "Algorithm Loop1(n):\ns ← 0\nfor i ← 1 to n² do\n    for j ← 1 to i do\n        s ← s + i",
        options: { A: "O(n³)", B: "O(n² lg n)", C: "O(n⁴ lg n)", D: "O(n⁴)" },
        ans: "D",
        exp: "The inner loop runs 1 + 2 + ... + n² times. With m = n² this is m(m + 1)/2 = n²(n² + 1)/2 = O(n⁴). O(n³) forgets that i itself goes up to n².",
        ar: "الحلقة الداخلية تصل إلى مربع n وليس إلى n، فالمجموع من الدرجة الرابعة.",
        note: "The lectures count steps for loops that go up to n. They have no loop that goes up to n². Method: write the count of the inner loop as a sum, replace the upper limit by m, use 1 + 2 + ... + m = m(m + 1)/2, then put m = n² back.",
        noteAr: "لا يوجد في المحاضرات مثال حلقة تنتهي عند مربع n. نكتب عدد مرات التنفيذ كمجموع، ثم نعوض بالحد الأعلى في قانون المتسلسلة.",
        src: "Chapter 1, p. 3; Chapter 3, pp. 40-42"
      },
      {
        n: "7",
        status: "missing",
        q: "Suppose you are given a sorted array, A, of n distinct integers in the range from 1 to n + 1, so there is exactly one integer in this range missing from A. What is the running time for finding the integer in this range that is not in A.",
        options: { A: "O(1)", B: "O(lg n)", C: "O(n lg n)", D: "O(n)" },
        ans: "B",
        exp: "Use binary search on the condition A[mid] = mid. Each comparison removes half of the array, so the time is O(lg n). A scan also finds it, but in O(n), and it does not use the fact that the array is sorted.",
        ar: "بما أن المصفوفة مرتبة نستخدم فكرة البحث الثنائي ونتخلص من النصف في كل خطوة.",
        note: "This problem is not in the lectures. Only binary search is. The idea: before the missing number, A[i] = i. After it, A[i] = i + 1. So if A[mid] = mid, search the right half, otherwise search the left half. Example: A = [1, 2, 3, 5, 6]. A[3] = 3, so go right. A[4] = 5 ≠ 4, so the missing number is 4.",
        noteAr: "قبل العدد الناقص تكون قيمة العنصر مساوية لرقمه، وبعده تزيد واحدًا. نفحص الوسط: لو تساويا نذهب يمينًا، وإلا نذهب يسارًا.",
        src: "Chapter 2, pp. 25-28 (binary search)"
      },
      {
        n: "8",
        q: "The shown recursive relation is defined by",
        codeTitle: "recursive_Relation",
        code: "Algorithm recursive_Relation (A,n)\nInput An array A of integer items and n=length[a]\nOutput Minimum Element\nIf (n=0) then\n    Return A[1]\nReturn min (recursive_Relation(A,n-1) , A[n])",
        options: {
          A: "T(n) = T(n/2 − 1) + O(1)",
          B: "T(n) = cT(n − 1) + O(lg n)",
          C: "T(n) = T(n − 1) + O(1)",
          D: "T(n) = T(n − 1) + Θ(n)"
        },
        ans: "C",
        exp: "One call on n − 1 elements, then one comparison. It is recursiveMax from Chapter 2 with min in place of max, and its solution is O(n). Θ(n) extra work would need a loop.",
        ar: "استدعاء واحد بحجم أقل بواحد، ثم مقارنة واحدة وقتها ثابت.",
        check: "The base case is printed as n = 0. The usual one is n = 1. It does not change the recurrence.",
        src: "Chapter 2, p. 24"
      }
    ]
  },
  {
    id: "quiz2",
    group: "ref",
    groupTitle: "أسئلة الدكتور والكويزات (44 سؤال)",
    title: "Quiz 2 (questions 1 to 10)",
    shortTitle: "Quiz 2 (Q1–Q10)",
    subtitle: "10 أسئلة • بدون حل ص 90–91 | محلول ص 73–76",
    questions: [
      {
        n: "1",
        q: "The Recurrence T(n) = 3 T(n/6) + O(n) for n > 1 and O(1) otherwise, is determined by",
        options: { A: "O(lg(n))", B: "= O(n)", C: "= O(n²)", D: "= O(n lg n)" },
        ans: "B",
        exp: "n^{log₆ 3} ≈ n^{0.61} is polynomially smaller than n, and 3(n/6) = (1/2)n: case 3, so T(n) = O(n). O(n lg n) would need a = b, for example 6T(n/6).",
        ar: "الدالة الخطية أكبر من الدالة الخاصة، فهي الحالة الثالثة والناتج خطي.",
        src: "Chapter 4, pp. 62-63"
      },
      {
        n: "2",
        q: "log n! is Ω(n log(n)) for n greater than",
        options: { A: "2", B: "0", C: "1", D: "4" },
        ans: "D",
        exp: "The lecture's proof ends with (n/2)(lg n − 1) ≥ (n lg n)/4. This step needs lg n ≥ 2, which means n ≥ 4.",
        ar: "الخطوة الأخيرة في إثبات المحاضرة تحتاج إلى أن يكون n أكبر من أو يساوي 4.",
        check: 'The lecture says n ≥ 4, not "greater than 4". Also, with the constant 1/4 the inequality already holds for smaller n (at n = 2: 1 ≥ 0.5). So 4 is the limit used in the proof, not the first n that works.',
        src: "Chapter 3, p. 43"
      },
      {
        n: "3",
        q: "For big data, merge_sort algorithm is difficult to be applied because of its",
        options: { A: "data structure", B: "non of the answers", C: "time complexity", D: "space complexity" },
        ans: "D",
        exp: "Merge sort is not in place: it needs an extra array to merge. Its time, O(n lg n), is as good as a comparison sort can get, so time is not the problem.",
        ar: "يحتاج إلى مصفوفة إضافية بحجم البيانات، والمشكلة في المساحة وليست في الوقت.",
        src: "Chapter 5, p. 65; Lecture 2, slides 45-46"
      },
      {
        n: "4",
        q: "The time complexity of INSERTION-SORT on the sorted array of n integer values",
        options: { A: "O(lg(n))", B: "O(n lg(n))", C: "O(n²)", D: "O(n)" },
        ans: "D",
        exp: "The while test fails at once for each element (t_j = 1), so T(n) = an + b. O(n²) is the worst case, the reverse order.",
        ar: "هذه أفضل حالة: مقارنة واحدة لكل عنصر بدون أي نقل.",
        src: "Chapter 2, p. 22"
      },
      {
        n: "5",
        status: "partly",
        q: "Algorithm A uses 10 n lgn operations, while algorithm B uses n² operations. Determine the value n₀ such that A is better than B for n ≥ n₀",
        options: { A: "10", B: "30", C: "20", D: "60" },
        ans: "D",
        exp: "A is better when 10 lg n < n. At n = 30: 49 > 30. At n = 58: 58.6 > 58. At n = 59: 58.8 < 59. So 60 is the only choice for which the condition holds from n₀ on.",
        ar: "نقسم الطرفين على n ثم نجرب الاختيارات. أول اختيار تتحقق عنده المتباينة هو 60.",
        check: "The exact limit is n₀ = 59. 60 is the closest choice that works.",
        note: "The lectures explain that an asymptotically better algorithm wins only for large n (Chapter 3, pp. 45-46), but they do not calculate the crossover point. Method: write the inequality, cancel the common factor, then test values, because 10 lg n = n has no simple algebraic solution.",
        noteAr: "المحاضرة تذكر أن الأفضل يتفوق في القيم الكبيرة فقط، لكنها لا تحسب نقطة التحول. نكتب المتباينة ونختصر ثم نجرب القيم.",
        src: "Chapter 3, pp. 45-46"
      },
      {
        n: "6",
        q: "Given the array A(4, 7, 9, 22, 37, 39, 41, 45), then the expected running time comparisons to sort the array A using Merge-Sort algorithm equals to",
        options: { A: "64", B: "8", C: "24", D: "48" },
        ans: "C",
        exp: "n lg n = 8 · lg 8 = 8 · 3 = 24. Merge sort does the same splits even if the array is sorted, so 8 is wrong. 64 is n².",
        ar: "نعوض في القانون: 8 مضروبة في 3. كون المصفوفة مرتبة لا يغير عدد المستويات.",
        check: "24 is the value of the formula n lg n. The exact number of comparisons between elements is smaller: 12 for this sorted array, and at most 17 for any 8 elements.",
        src: "Chapter 4, pp. 53-54"
      },
      {
        n: "7",
        status: "missing",
        q: "The time complexity of T(n) = max{3T(n/2), 5T(n/4)} + O(n²) is",
        options: { A: "= O(n lg n)", B: "= O(n² lg(n))", C: "= O(n² lg² n)", D: "= O(n²)" },
        ans: "D",
        exp: "3T(n/2): n^{lg 3} ≈ n^{1.58}. 5T(n/4): n^{log₄ 5} ≈ n^{1.16}. Both are polynomially smaller than n², so both are case 3 and give O(n²).",
        ar: "نحل كل معادلة وحدها بالنظرية الرئيسية. الاثنتان تعطيان مربع n.",
        note: "A recurrence with max of two master-theorem terms is not in the lectures. Method: solve T₁ = 3T(n/2) + n² and T₂ = 5T(n/4) + n² separately, and check that n² dominates in both. For a safe proof use T(n) ≤ dn²: the recursive part is at most max(3/4, 5/16)dn² = (3/4)dn², which leaves room for the O(n²) term.",
        noteAr: "وجود أكبر قيمة بين حدين غير مشروح في المحاضرات. نحل كل حد وحده، ثم نأخذ الأكبر من الناتجين.",
        src: "Chapter 4, pp. 62-63 (master theorem)"
      },
      {
        n: "8",
        status: "missing",
        q: "On Searching a sorted list A of n strings with maximum length K for a string S of length M, the time complexity of binary_search(A, S) algorithm is",
        options: { A: "O(K lg(n))", B: "= O(n * M)", C: "= O(n * M * K)", D: "O(M lg n)" },
        ans: "D",
        exp: "Binary search makes O(lg n) steps. Each step compares S with one string, letter by letter, in at most M letters. The total is O(M lg n). The choices with n are linear scans.",
        ar: "عدد الخطوات لوغاريتمي، وكل خطوة تقارن حروف الكلمة المطلوبة واحدًا واحدًا.",
        check: "Ambiguous. One comparison stops after at most min(K, M) letters, so O(K lg n) is also a valid upper bound. O(M lg n) is chosen because S can be in the list only if M ≤ K, which makes it the tighter one. Please confirm the official answer with the professor.",
        note: "Binary search on strings is not in the lectures. There, comparing two keys always costs O(1). For strings one comparison costs the number of letters checked. So: total = (number of steps) × (cost of one comparison).",
        noteAr: "في المحاضرات مقارنة مفتاحين وقتها ثابت. أما في الكلمات فالمقارنة تكلف عدد الحروف، فنضربها في عدد خطوات البحث الثنائي.",
        src: "Chapter 2, pp. 25-28 and 30-31"
      },
      {
        n: "9",
        status: "partly",
        q: "On Sorting a list A of 8 integer values, BubbleSort(A) needs .... Comparisons",
        options: { A: "more than 80", B: "less than 64", C: "only 24", D: "only 64" },
        ans: "B",
        exp: 'The number of comparisons is 7 + 6 + ... + 1 = (8 · 7)/2 = 28, which is less than 64. "only 64" uses n² as if it were an exact count, and 24 is n lg n.',
        ar: "العدد الفعلي 28. الرقم 64 هو مربع n، وهذا حد أعلى وليس عددًا دقيقًا.",
        note: "The lectures give only the O(n²) row for bubble sort (Lecture 2, slides 45-46), not the algorithm. The idea: each pass compares neighbours and swaps them if they are in the wrong order, so the largest value moves to the end. Pass 1 needs n − 1 comparisons, pass 2 needs n − 2, and so on: n(n − 1)/2 in total.",
        noteAr: "المحاضرة تذكر الوقت فقط ولا تشرح الخوارزمية. في كل مرور نقارن كل عنصر بجاره ونبدل، فينتقل الأكبر إلى النهاية، ويقل عدد المقارنات واحدًا كل مرة.",
        src: "Lecture 2, slides 45-46"
      },
      {
        n: "10",
        status: "partly",
        q: "Consider the following recurrence equation, defining a function T(n) = T(n − 1) + O(n²) for n > 1 and O(1) otherwise, then the time complexity of T(n) is",
        options: { A: "O(n²)", B: "O(n lg² n)", C: "O(n³)", D: "= O(n² lg(n))" },
        ans: "C",
        exp: "Repeated substitution gives 1² + 2² + ... + n²: n terms, each at most n², so O(n³). O(n²) counts only the last term. The size drops by 1, so there are n levels, not lg n.",
        ar: "نجمع مربعات الأعداد، وعددها n، فالناتج من الدرجة الثالثة.",
        note: "The lectures solve T(n − 1) + O(1) and T(n − 1) + O(n), but not T(n − 1) + O(n²), and they do not give the sum of squares: 1² + 2² + ... + n² = n(n + 1)(2n + 1)/6. Rule to remember: T(n) = T(n − 1) + O(n^k) gives O(n^{k+1}).",
        noteAr: "قانون مجموع المربعات غير موجود في المحاضرات. القاعدة السريعة: عندما ينقص الحجم واحدًا كل مرة، نزيد أس n واحدًا.",
        src: "Chapter 4, pp. 55-56; Chapter 5, p. 72"
      }
    ]
  },
  {
    id: "ex3",
    group: "ref",
    groupTitle: "أسئلة الدكتور والكويزات (44 سؤال)",
    title: "Exercise 3: Algorithm analysis & design (questions 1 to 10)",
    shortTitle: "Exercise 3 (Q1–Q10)",
    subtitle: "10 أسئلة • بدون حل ص 91–92 | محلول ص 77–80",
    questions: [
      {
        n: "1",
        q: "Consider the recurrence equation T(n) = 2 T(√n) + O(1), then the time complexity of T(n) is (hint: substitute lg n = z)",
        options: { A: "O(n)", B: "O(lg lg n)", C: "O(lg n)", D: "O(√n)" },
        ans: "C",
        exp: "S(z) = 2S(z/2) + O(1) is case 1, so S(z) = O(z) and T(n) = O(lg n). O(lg lg n) would need only one subproblem, T(√n). The lecture's example adds lg n and gives O(lg n lg lg n).",
        ar: "بعد التعويض نحصل على وقت خطي في z، ثم نرجع z إلى لوغاريتم n.",
        src: "Chapter 4, p. 64"
      },
      {
        n: "2",
        q: "Which of the following functions provides the maximum asymptotic complexity",
        options: { A: "O(n²)", B: "O(n lg n)", C: "O(n)", D: "O(2^n)" },
        ans: "D",
        exp: "An exponential function grows faster than any polynomial. The order here is n < n lg n < n² < 2^n.",
        ar: "الدالة الأسية أسرع نموًّا من أي كثيرة حدود.",
        src: "Chapter 3, pp. 45-46"
      },
      {
        n: "3",
        q: "The height of the binary tree with n elements equals to",
        options: { A: "n", B: "√n", C: "n/2", D: "lg n" },
        ans: "D",
        exp: "A complete binary tree with n nodes, like a heap, has height ⌊lg n⌋, because the number of nodes doubles at each level.",
        ar: "عدد العقد يتضاعف في كل مستوى، فالارتفاع لوغاريتمي.",
        check: 'The question does not say "complete" or "balanced". A general binary tree can be a chain of height n − 1. lg n is the intended answer, because all the trees with a known height in the lectures (heap, merge-sort tree) are balanced.',
        src: "Lecture 1, slides 17-19; Chapter 4, p. 54"
      },
      {
        n: "4",
        q: "The maximum number of leaves in the tree for the recurrence relation T(n) = aT(n/b) + f(n)",
        options: { A: "n lg n", B: "n^{log_b a}", C: "√n", D: "lg n" },
        ans: "B",
        exp: "The depth is log_b n and each node has a children, so there are a^{log_b n} = n^{log_b a} leaves. This is the special function of the master theorem. lg n describes the depth, not the leaves.",
        ar: "عدد الأبناء مرفوع لأس العمق. في مثال المحاضرة كان عدد الأوراق n^{log₄ 3}.",
        src: "Chapter 4, pp. 58, 62; Chapter 1, p. 3 (rule 5)"
      },
      {
        n: "5",
        q: "Quick sort is the fastest available method of sorting because of",
        options: {
          A: "it's in place algorithm",
          B: "number of comparisons is O(n)",
          C: "it's in place algorithm and number of comparisons needed is O(n lg n)",
          D: "it is not a comparison algorithm"
        },
        ans: "C",
        exp: 'Both facts are in the lecture: it sorts in place, and its expected time is Θ(n lg n) with small constant factors. "In place" alone is not enough, because insertion sort is in place too.',
        ar: "السبب هو الصفتان معًا: لا يحتاج إلى مصفوفة إضافية، وعدد المقارنات المتوقع صغير.",
        check: "O(n lg n) is the expected number of comparisons. The worst case is Θ(n²).",
        src: "Chapter 5, pp. 65, 80-83"
      },
      {
        n: "6",
        q: "Which of the following algorithm design technique is used in merge sort",
        options: { A: "Greedy method", B: "Backtracking", C: "Dynamic programming", D: "Divide and Conquer" },
        ans: "D",
        exp: "Split the array into two halves, sort each one recursively, then merge. The subproblems are independent, so dynamic programming does not help. (Backtracking is not covered in the lectures.)",
        ar: "نقسم المصفوفة إلى نصفين مستقلين ثم ندمج، وهذا هو أسلوب فرّق تسد.",
        src: "Chapter 4, p. 49; Lecture 3, slides 13, 46"
      },
      {
        n: "7",
        status: "partly",
        q: "The following algorithm is characterized by a recurrence relation of",
        codeTitle: "fnr",
        code: "Algorithm fnr(L,n,i):\nInput:- a list of L[0..n] of compared elements with size n, and an\n        index i from 0 to n\nif i==n :\n    return\nfor j=0 to i+1 do\n    if L[i]>=L[j]\n        swap(L[i], L[j])\nfnr(L,n,i+1)",
        options: {
          A: "T(n) = T(n − 1) + O(n)",
          B: "T(n) = T(n − 1) + O(1)",
          C: "T(n) = cT(n/2) + O(lg n)",
          D: "T(n) = T(n/2) + O(n)"
        },
        ans: "A",
        exp: "There is one recursive call, and it moves i one step closer to n: one element less, T(n − 1). The loop before it costs O(n). O(1) would be right only without the loop. The solution is O(n²).",
        ar: "الاستدعاء يقلل المسألة عنصرًا واحدًا، والحلقة تكلف وقتًا خطيًّا.",
        note: "This sorting algorithm (a recursive exchange sort) is not in the lectures. Reading a recurrence from code is (Chapter 2, p. 24). Method: 1) count the recursive calls. 2) See how much the size shrinks: by 1 gives T(n − 1), by half gives T(n/2). 3) Add the work outside the call: no loop is O(1), one loop is O(n).",
        noteAr: "الخوارزمية نفسها غير موجودة في المحاضرات. ننظر إلى ثلاثة أشياء: عدد الاستدعاءات، وكم ينقص الحجم، والعمل خارج الاستدعاء.",
        src: "Chapter 2, p. 24; Chapter 5, p. 72"
      },
      {
        n: "8",
        status: "missing",
        q: "The result of the following recursive method with n = 6 and r = 2",
        codeTitle: "recusiveComb",
        code: "static int recusiveComb(int n, int r)\n{ if (n==r || r==0)\n      return 1;\n  else\n      return RecursiveComb(n-1,r) + recusiveComb(n-1,r-1)\n}",
        options: { A: "20", B: "15", C: "10", D: "30" },
        ans: "B",
        exp: "The method computes C(6, 2) = (6 · 5)/2 = 15. By the recursion: C(6, 2) = C(5, 2) + C(5, 1) = 10 + 5. 10 is C(5, 2), 20 is C(6, 3), and 30 forgets to divide by 2.",
        ar: "الدالة تحسب عدد طرق اختيار عنصرين من ستة، وهو 15.",
        note: "Combinations are not in the lectures. C(n, r) is the number of ways to choose r items from n, and C(n, r) = C(n − 1, r) + C(n − 1, r − 1): either item n is left out, or it is taken. For r = 2 there is a shortcut: n(n − 1)/2. For r = 1 the value is n.",
        noteAr: "التوافيق غير موجودة في المحاضرات. العنصر الأخير إما نتركه أو نأخذه، فنجمع الحالتين. وعند اختيار عنصرين: نضرب n في n ناقص 1 ونقسم على 2.",
        src: "Chapter 2, pp. 23-24 (recursion only)"
      },
      {
        n: "9",
        q: "Recurrence relation of Quick Sort Algorithm in Worst Case Scenario along with Time Complexity in Worst Case.",
        options: {
          A: "T(n) = 2T(n/2) + O(n)",
          B: "T(n) = T(n − 1) + O(n)",
          C: "T(n) = 2T(n/2) + O(n²)",
          D: "T(n) = T(n/10) + T(9n/10) + O(n)"
        },
        ans: "B",
        exp: "The worst split gives n − 1 and 0 elements, so T(n) = T(n − 1) + O(n) = O(n²). 2T(n/2) + O(n) is the best case. The 9-to-1 split looks bad, but it is still O(n lg n).",
        ar: "أسوأ تقسيم يضع كل العناصر في جهة واحدة، فينقص الحجم واحدًا فقط كل مرة.",
        src: "Chapter 5, pp. 72-74"
      },
      {
        n: "10",
        q: "QuickSort Program Q makes t1 comparisons for sorted input {1, 2, 3, 4, 5} and t2 comparisons for unsorted input {4, 1, 5, 3, 2}. Typically,",
        options: { A: "t1 = 5", B: "t2 = 25", C: "t1 > t2", D: "t1 = t2" },
        ans: "C",
        exp: "Sorted input is the worst case: t1 = 4 + 3 + 2 + 1 = 10. For the second input, the lecture's PARTITION (last element as pivot) needs only t2 = 4 + 2 = 6: pivot 2 leaves {1} and {5, 3, 4}, and then pivot 4 leaves two single elements.",
        ar: "المصفوفة المرتبة هي أسوأ حالة للترتيب السريع، فعدد مقارناتها أكبر.",
        src: "Chapter 5, pp. 71-72"
      }
    ]
  },
  {
    id: "ex1",
    group: "ref",
    groupTitle: "أسئلة الدكتور والكويزات (44 سؤال)",
    title: "Exercise 1: Theory of Algorithms, Analysis & Design (Q1–Q17)",
    shortTitle: "Exercise 1 (Q1–Q17)",
    subtitle: "17 سؤال • بدون حل ص 93–95 | محلول ص 81–88",
    banner: "ملاحظة من الملف: مفيش سؤال رقم 10، ورقم 11 مكرر مرتين (11a و 11b). وفي الأسئلة 1 و 11b و 15 و 16 الاختيار الدقيق مش موجود ضمن الاختيارات المطبوعة.",
    questions: [
      {
        n: "1",
        q: "Suppose you are given the array A = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], and you then perform the binary search algorithm to find the number 8. Which numbers in the array A are compared against the number 8?",
        options: { A: "{6,10,8}", B: "{5,9,7,8}", C: "{6,9,8}", D: "{7,10,8}" },
        ans: "C",
        ansText: "{6, 9, 7, 8} (أقرب اختيار مطبوع: C)",
        exp: "This set {6, 9, 7, 8} is not among the printed choices. The closest one is C. Indices 1..12: mid = ⌊6.5⌋ = 6, then 7..12: ⌊9.5⌋ = 9, then 7..8: ⌊7.5⌋ = 7, then 8..8: 8. Choice C has the right numbers but leaves out 7.",
        ar: "الترتيب الصحيح هو 6 ثم 9 ثم 7 ثم 8. الاختيار C ينقصه الرقم 7 فقط.",
        check: "No printed choice is exact. Rounding the middle up gives 7, 10, 9, 8, which is not printed either. The same question in Quiz 1 (question 2) does print {6,9,7,8}, so C is most likely a misprint. Please confirm with the professor.",
        src: "Chapter 2, pp. 25-28"
      },
      {
        n: "2",
        status: "missing",
        q: "Suppose you are given a sorted array, A, of n distinct integers in the range from 1 to n + 1, so there is exactly one integer in this range missing from A. What is the running time for finding the integer in this range that is not in A.",
        options: { A: "O(n)", B: "O(n lg n)", C: "O(lg n)", D: "O(1)" },
        ans: "C",
        exp: "Use binary search on the condition A[mid] = mid. If it holds, the missing number is to the right, otherwise to the left. Each comparison removes half of the array, so the time is O(lg n). A full scan, O(n), does not use the fact that A is sorted.",
        ar: "المصفوفة مرتبة، فنفحص الوسط ونتخلص من النصف في كل خطوة.",
        note: "Only binary search itself is in the lectures. Before the missing number A[i] = i, and after it A[i] = i + 1. Example: A = [1, 2, 4, 5]. A[2] = 2, so go right. A[3] = 4 ≠ 3, so the missing number is 3. This is the same problem as Quiz 1, question 7.",
        noteAr: "قبل العدد الناقص تكون قيمة العنصر مساوية لرقمه، وبعده تزيد واحدًا. هذا نفس سؤال 7 في الكويز الأول.",
        src: "Chapter 2, pp. 25-28 (binary search)"
      },
      {
        n: "3",
        status: "partly",
        q: "Give a big-Oh characterization, in terms of n, of the running time of the Loop1 method shown",
        codeTitle: "Loop1",
        code: "Algorithm Loop1(n):\ns ← 0\nfor i ← 1 to n² do\n    for j ← 1 to i do\n        s ← s + i",
        options: { A: "O(n³)", B: "O(n³ lg n)", C: "O(n⁴ lg n)", D: "O(n⁴)" },
        ans: "D",
        exp: "The inner statement runs 1 + 2 + ... + n² = n²(n² + 1)/2 times, which is O(n⁴). Check with n = 2: 1 + 2 + 3 + 4 = 10 = (4·5)/2. There is no lg n, because no loop halves or doubles its counter.",
        ar: "الحلقة الداخلية تصل إلى مربع n، ومجموع الأعداد حتى مربع n من الدرجة الرابعة.",
        note: "The lectures only have loops that go up to n. Method: write the count as a sum up to m, use m(m + 1)/2, then put m = n². This is the same loop as Quiz 1, question 6.",
        noteAr: "نكتب عدد مرات التنفيذ كمجموع، ثم نعوض بمربع n في قانون المتسلسلة. نفس فكرة سؤال 6 في الكويز الأول.",
        src: "Chapter 1, p. 3; Chapter 3, pp. 40-42"
      },
      {
        n: "4",
        status: "partly",
        q: "The function log³ n is small oh of",
        options: { A: "o(n^{1/3})", B: "o(n)", C: "o(log n)", D: "o(n²)" },
        ans: "A",
        exp: "Small oh means that the ratio goes to 0. Any power of log n grows more slowly than any positive power of n, so log³ n / n^{1/3} → 0. o(log n) is false, because log³ n / log n = log² n → ∞. Of the true choices, n^{1/3} is the smallest, so A says the most.",
        ar: "أي قوة للوغاريتم أبطأ نموًّا من أي قوة موجبة لـ n، حتى الجذر التكعيبي. نختار A لأنها أدق اختيار صحيح.",
        check: "More than one choice is true. log³ n is also o(n) and o(n²). Only C is false. A is chosen because it is the tightest.",
        note: "The lectures define small oh (pp. 44-45) and place log² n below √n in Table 1 (p. 46), but they do not state the general rule: log^k n is o(n^ε) for every k and every ε > 0. To see it, put n = 2^z: the ratio becomes z³ / 2^{z/3}, and an exponential beats a polynomial.",
        noteAr: "القاعدة العامة غير مكتوبة في المحاضرات. نعوض عن n بقوة للعدد 2، فتصبح المقارنة بين كثيرة حدود ودالة أسية، والأسية تفوز.",
        src: "Chapter 3, pp. 44-46"
      },
      {
        n: "5",
        q: "The shown recursive relation is defined by",
        codeTitle: "recursive_Relation",
        code: "Algorithm recursive_Relation (A,n)\nInput An array A of integer items and n=length[a]\nOutput Minimum Element\nIf (n=0) then\n    Return A[1]\nReturn min (recursive_Relation(A,n-1) , A[n])",
        options: {
          A: "T(n) = T(n − 1) + Θ(n)",
          B: "T(n) = cT(n − 1) + O(lg n)",
          C: "T(n) = T(n − 1) + O(1)",
          D: "non of the above"
        },
        ans: "C",
        exp: "There is one call on n − 1 elements, then one min of two values, which takes constant time. Θ(n) extra work would need a loop, and there is none. The solution is T(n) = O(n).",
        ar: "استدعاء واحد بحجم أقل بواحد، ثم مقارنة واحدة وقتها ثابت.",
        check: "The base case is printed as n = 0. The usual one is n = 1. It does not change the recurrence.",
        src: "Chapter 2, p. 24"
      },
      {
        n: "6",
        q: "Consider the following recurrence equation, defining a function T(n) = T(n − 1) + n for n > 1 and O(1) otherwise is given by",
        options: { A: "n(n − 1)/2", B: "n lg(n + 1)", C: "n²", D: "n(n + 1)/2" },
        ans: "D",
        exp: "Repeated substitution gives n + (n − 1) + ... + 2 + T(1). With T(1) = 1 this is n(n + 1)/2. Check with n = 3: 3 + 2 + 1 = 6 = (3·4)/2, but (3·2)/2 = 3 and 3² = 9.",
        ar: "نجمع الأعداد من 1 إلى n. جرّب n = 3 للتأكد: الناتج 6.",
        check: "The exact form assumes T(1) = 1. The question says only O(1). In order of growth, A and C are also Θ(n²), but they are not the exact sum.",
        src: "Chapter 1, p. 3; Chapter 4, pp. 55-56"
      },
      {
        n: "7",
        q: "The function c log n + log log n is",
        options: { A: "Θ(log log n)", B: "Θ(log n)", C: "O(log² n)", D: "O(n)" },
        ans: "B",
        exp: "log log n is a lower-order term, so for c > 0 and large n: c log n ≤ c log n + log log n ≤ (c + 1) log n. That is exactly the definition of Θ(log n). A keeps the smaller term, which is wrong.",
        ar: "الحد الأصغر لا يؤثر، فالدالة محصورة بين نسختين من اللوغاريتم.",
        check: "C and D are also true, but only as loose upper bounds. B is the tight answer.",
        src: "Chapter 3, p. 37 (the example 3 log n + log log n)"
      },
      {
        n: "8",
        status: "partly",
        q: "Consider the following recurrence equation, defining a function T(n) = T(n − 1) + 2^n for n > 0 has a time complexity",
        options: { A: "O(n·2^n)", B: "O(n lg(n))", C: "O(n³)", D: "O(2^n)" },
        ans: "D",
        exp: "T(n) = T(0) + 2¹ + 2² + ... + 2^n = T(0) + 2^{n+1} − 2, so T(n) = O(2^n). O(n·2^n) is an upper bound too, but it is not tight: it treats all n terms as equal to the last one.",
        ar: "الحد الأخير أكبر من مجموع كل ما قبله تقريبًا، فالناتج من رتبة الحد الأخير.",
        note: "This recurrence is not solved in the lectures, but both tools are there: repeated substitution (Chapter 4) and the geometric sum (Chapter 1). In T(n) = T(n − 1) + f(n), add f(1) + ... + f(n). This is the same recurrence as Quiz 1, question 5.",
        noteAr: "نجمع قيم الدالة كلها، ولو كانت أسية فالحد الأخير هو الذي يحدد الناتج. نفس سؤال 5 في الكويز الأول.",
        src: "Chapter 1, p. 3; Chapter 4, pp. 55-56"
      },
      {
        n: "9",
        q: "Suppose we are given a sequence S of n elements. Assuming the first half of S is ordered while the other half of S is a constant number greater than S[n/2]. Then the time complexity of:",
        table: {
          headers: ["Algorithm", "(1)", "(2)", "(3)", "(4)"],
          rows: [
            ["Merge-Sort", "O(n)", "O(n log n)", "O(n²)", "O(lg n)"],
            ["Insertion Sort", "O(n)", "O(n log n)", "O(n²)", "O(lg n)"],
            ["Bubble Sort", "O(n)", "O(n log n)", "O(n²)", "O(lg n)"]
          ]
        },
        ansText: "Merge-Sort: O(n log n)  |  Insertion Sort: O(n)  |  Bubble Sort: O(n²)",
        exp: "First see what the input is. The first half is in increasing order, and the second half is one repeated value that is greater than the last element of the first half. So S is already sorted.",
        expTable: {
          headers: ["Algorithm", "Answer", "Why"],
          rows: [
            ["Merge-Sort", "O(n log n)", "It always splits down to single elements and merges every level. The order of the input does not matter."],
            ["Insertion Sort", "O(n)", "Best case: the while test fails at once for every element (t_j = 1). Equal values do not move."],
            ["Bubble Sort", "O(n²)", "The plain version always makes n(n − 1)/2 comparisons. This is the value in the lecture's table."]
          ]
        },
        ar: "المصفوفة مرتبة من الأساس، لأن النصف الثاني قيمة واحدة مكررة أكبر من آخر عنصر في النصف الأول. إذن هي أفضل حالة لترتيب الإدخال، ولا تفرق مع الدمج.",
        check: "Bubble sort depends on the version. If it stops after a pass with no swap, one pass is enough here and the time is O(n). O(n²) is chosen because the lecture's table gives it even for the best case. Please confirm with the professor which version is meant.",
        src: "Chapter 2, p. 22; Chapter 4, pp. 53-54; Lecture 2, slides 45-46"
      },
      {
        n: "11a",
        status: "missing",
        q: "The result of the following recursive method with n = 6 and r = 2;",
        codeTitle: "recusiveComb",
        code: "static int recusiveComb(int n, int r)\n{ if (n==r || r==0)\n      return 1;\n  else\n      return RecursiveComb(n-1,r) + recusiveComb(n-1,r-1)\n}",
        options: { A: "20", B: "15", C: "10", D: "30" },
        ans: "B",
        exp: "The method computes C(6, 2) = (6 · 5)/2 = 15. By the recursion: C(6, 2) = C(5, 2) + C(5, 1) = 10 + 5. 10 is only C(5, 2), 20 is C(6, 3), and 30 is 6 · 5.",
        ar: "الدالة تحسب عدد طرق اختيار عنصرين من ستة، وهو 15.",
        note: "Combinations are not in the lectures. C(n, r) = C(n − 1, r) + C(n − 1, r − 1): item n is either left out or taken. For r = 2 use the shortcut n(n − 1)/2. This is the same question as Exercise 3, question 8.",
        noteAr: "العنصر الأخير إما نتركه أو نأخذه، فنجمع الحالتين. نفس سؤال 8 في التمرين الثالث.",
        src: "Chapter 2, pp. 23-24 (recursion only)"
      },
      {
        n: "11b",
        status: "partly",
        q: "The Recurrence T(n) = 6T(n/2) + n² describe the running time of an algorithm B. A competing algorithm B' has a running time of T'(n) = aT'(n/4) + n². What is the largest integer value for a such that B' is asymptotically faster than B.",
        options: { A: "1.1", B: "1.0", C: "1.6", D: "2.5" },
        ansText: "a = 35 (الإجابة الصحيحة غير موجودة ضمن الاختيارات المطبوعة)",
        exp: "Algorithm B: n^{log₂ 6} ≈ n^{2.585} is polynomially larger than n²: case 1, so T(n) = Θ(n^{log₂ 6}). Algorithm B': for a > 16 it is case 1 too, so T'(n) = Θ(n^{log₄ a}). B' is faster when log₄ a < log₂ 6. Since log₂ 6 = log₄ 6² = log₄ 36, we need a < 36. The largest integer is 35.",
        ar: "نحل المعادلتين بالنظرية الرئيسية ثم نقارن الأسّين. نحوّل الأساس من 2 إلى 4 بتربيع العدد 6، فيصبح الشرط أن يكون a أقل من 36.",
        check: "The printed choices cannot be right. Three are not integers, and 1.0 is not the largest. At a = 36 both have the same order, so B' is not faster. Please ask the professor for the correct choices.",
        note: "The master theorem is in the lectures (pp. 62-63), but not a question with an unknown a. Method: 1) solve the known recurrence. 2) Write the unknown one as n^{log_b a}. 3) Compare the exponents in the same base: log₂ x = log₄ x².",
        noteAr: "المحاضرات تشرح النظرية بقيم معروفة فقط. هنا a مجهولة: نحل المعادلة المعروفة، ثم نقارن الأسّين بعد توحيد الأساس.",
        src: "Chapter 4, pp. 62-63; Chapter 1, p. 3"
      },
      {
        n: "12",
        q: "Characterize the following recurrence equations using the master theorem (assuming that T(n) = c for n < d, for constants c > 0 and d ≥ 1), T(n) = 16T(n/2) + (n log n)⁴",
        options: { A: "Θ((n log n)⁵)", B: "Θ(n⁴ log⁵ n)", C: "Θ(n⁴ log⁴ n)", D: "Θ(n⁵)" },
        ans: "B",
        exp: "a = 16, b = 2, so the special function is n^{log₂ 16} = n⁴. And f(n) = (n log n)⁴ = n⁴ log⁴ n. This is case 2 with k = 4: raise the power of the log by one, T(n) = Θ(n⁴ log⁵ n). A also raises the power of n, and C forgets the extra log.",
        ar: "الدالة الخاصة هي n أس 4، والدالة f تساويها مضروبة في لوغاريتم أس 4. إذن الحالة الثانية: نزيد أس اللوغاريتم واحدًا فقط.",
        check: "The last choice is printed with the letter b again in the original sheet. Here it is D.",
        src: "Chapter 4, pp. 62-63"
      },
      {
        n: "13",
        q: "If you have the following Code, compute the time complexity",
        codeTitle: "SQ",
        code: "Function SQ(A)\n1. C ← 0\n2. D ← 0\n3. while (D ≠ A)\n    a. C ← C+A\n    b. D ← D+1\n4. RETURN (C)\nEnd of Function SQ",
        ansText: "Θ(A) — linear in the value of A (or O(n) if n = A)",
        exp: "D starts at 0 and grows by 1 until it equals A, so the body runs exactly A times. So T(A) = c₁A + c₂ = Θ(A), or O(n) if we write n = A. The function adds A to C, A times, so it returns A². For example, SQ(3) gives C = 3, 6, 9.",
        expTable: {
          headers: ["Line", "Cost of one run", "Number of runs"],
          rows: [
            ["1, 2", "constant", "1"],
            ["3 (the test)", "constant", "A + 1"],
            ["a, b", "constant", "A"],
            ["4", "constant", "1"]
          ]
        },
        ar: "الحلقة تتكرر بعدد قيمة A، وكل دورة وقتها ثابت، فالوقت خطي. والدالة تحسب مربع العدد عن طريق الجمع المتكرر.",
        check: "The result is A², but the time is not quadratic. The code also assumes that A is a non-negative integer. For a negative A, D never equals A and the loop does not stop.",
        src: "Chapter 2, pp. 19-22 (counting operations)"
      },
      {
        n: "14",
        q: "A function f(n) is o(g(n)) if ∃ positive constants c and n₀ such that f(n) ........ c·g(n) ∀ n ≥ n₀",
        options: { A: "≤", B: ">", C: "=", D: "≠" },
        ans: "A",
        exp: 'f stays on or below c·g(n) from n₀ on: g is a ceiling for f, so the sign is ≤. ">" would describe a floor.',
        ar: "الدالة g سقف للدالة f، فالعلامة أصغر من أو يساوي.",
        check: 'The sentence prints a small o, but "there exist constants c and n₀" is the definition of big O. In small oh the inequality must hold for any constant c > 0. The sign in the lecture is ≤ in both definitions, so the answer does not change.',
        src: "Chapter 3, pp. 36-37, 44"
      },
      {
        n: "15",
        q: "f(n) is Ω(g(n)) if ∃ positive constants c and n₀ such that f(n) ........ c·g(n) ∀ n ≥ n₀",
        options: { A: "≤", B: ">", C: "=", D: "≠" },
        ans: "B",
        ansText: "≥ (أقرب اختيار مطبوع: B '>')" ,
        exp: 'f stays on or above c·g(n): g is a floor for f. The lecture writes 0 ≤ c·g(n) ≤ f(n), which means f(n) ≥ c·g(n). ">" is the only choice in that direction.',
        ar: "الدالة g أرضية للدالة f، فالعلامة أكبر من أو يساوي، وأقرب اختيار هو أكبر من.",
        check: 'The exact sign, ≥, is not printed. ">" still works when g is positive: if f(n) ≥ c·g(n), then f(n) > (c/2)g(n), so a smaller constant gives the strict sign.',
        src: "Chapter 3, p. 37"
      },
      {
        n: "16",
        q: "f(n) is Θ(g(n)) if ∃ positive constants c₁, c₂, and n₀ such that c₁·g(n) ≤ f(n) ≤ c₂·g(n) ∀ n ...... n₀",
        options: { A: "≤", B: ">", C: "=", D: "≠" },
        ans: "B",
        ansText: "≥ (أقرب اختيار مطبوع: B '>')",
        exp: 'The two bounds must hold for all large n, from n₀ on: n ≥ n₀. ">" is the only choice that describes large values. "≤" would describe only the small ones, which do not matter.',
        ar: "الشرط يخص القيم الكبيرة، أي من بداية n₀ فما بعدها. أقرب اختيار هو أكبر من.",
        check: 'The exact sign, ≥, is not printed. For integers, n > n₀ is the same as n ≥ n₀ + 1, so ">" only means a different choice of n₀.',
        src: "Chapter 3, pp. 35-36"
      },
      {
        n: "17",
        q: "Show the recursion tree for T(n) = T(n/3) + T(2n/3) + O(n)",
        ansText: "Total cost: O(n lg n) — tight Θ(n lg n) when the last term is exactly Θ(n)",
        svgTree: true,
        exp: "Write the O(n) term as cn and put it in the root. Each node of size m costs cm and has two children, of sizes m/3 and 2m/3.\n1. Cost of a level: c(n/3) + c(2n/3) = cn. Next level: c(n/9) + c(2n/9) + c(2n/9) + c(4n/9) = cn. Every full level costs cn. Below depth log₃ n some branches have ended, so a level costs at most cn.\n2. Height: the longest path is n → (2/3)n → (2/3)²n → ... → 1, so the height is log_{3/2} n = O(lg n).\n3. Total: at most cn · (log_{3/2} n + 1) = O(n lg n). The first log₃ n levels are full, so it is also Ω(n lg n), and the answer is tight: Θ(n lg n).",
        ar: "كل مستوى يكلف cn على الأكثر، والارتفاع لوغاريتمي لأن أطول مسار يضرب الحجم في ثلثين كل مرة. نضرب الاثنين فنحصل على n lg n.",
        check: "The master theorem does not apply here, because the two subproblems have different sizes. The tight Θ needs the last term to be exactly of order n. With only O(n), the safe answer is O(n lg n).",
        src: "Chapter 4, pp. 56-59 (the exercise on p. 59 is this same tree)"
      }
    ]
  }
);
