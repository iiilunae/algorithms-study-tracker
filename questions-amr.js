window.QUIZ_SETS = window.QUIZ_SETS || [];

window.QUIZ_SETS.push(
  {
    id: "lec1",
    group: "amr",
    groupTitle: "Exam-Style — د. عمرو",
    title: "Lecture 1: Heap Sort",
    shortTitle: "Lec 1: Heap Sort",
    subtitle: "20 سؤال • ص 14 (الأسئلة) | ص 47–51 (الحلول)",
    questions: [
      {
        n: "1",
        q: "The array A = [20, 14, 17, 8, 6, 9, 4, 1, 7, 10] is not a max-heap because of the element",
        options: { A: "17", B: "9", C: "10", D: "7" },
        ans: "C",
        exp: "10 is at index 10 and its parent is A[5] = 6 < 10. 17 is allowed to be larger than 14, because siblings have no order.",
        ar: "العنصر 10 أكبر من أبيه 6. أما الإخوة فلا يوجد ترتيب بينهم.",
        src: "slides 11, 16"
      },
      {
        n: "2",
        q: "The height of a heap with 500 elements equals to",
        options: { A: "7", B: "9", C: "8", D: "250" },
        ans: "C",
        exp: "2⁸ = 256 ≤ 500 < 512 = 2⁹, so ⌊lg 500⌋ = 8. Rounding up gives 9, which is the number of levels.",
        ar: "نقرب للأسفل. الرقم 9 هو عدد المستويات وليس الارتفاع.",
        src: "slides 17-19"
      },
      {
        n: "3",
        q: "The number of leaves in a heap with 37 elements is",
        options: { A: "19", B: "18", C: "36", D: "20" },
        ans: "A",
        exp: "The last parent is ⌊37/2⌋ = 18, so the leaves are at indices 19 to 37: 19 leaves.",
        ar: "آخر أب رقمه 18، وكل ما بعده أوراق.",
        src: "slide 15"
      },
      {
        n: "4",
        q: "In a heap with 40 elements, the number of children of node 20 is",
        options: { A: "1", B: "20", C: "2", D: "0" },
        ans: "A",
        exp: "Left(20) = 40 exists, but Right(20) = 41 is outside the heap. The last parent can have only one child when n is even.",
        ar: "الابن الأيسر رقمه 40 وموجود، والأيمن 41 غير موجود.",
        src: "slides 15-16"
      },
      {
        n: "5",
        q: "The array A = [3, 12, 10, 7, 11, 5, 6] after calling MAX-HEAPIFY(A, 1) becomes",
        options: {
          A: "[12, 11, 10, 7, 3, 5, 6]",
          B: "[12, 11, 10, 7, 5, 3, 6]",
          C: "[12, 10, 11, 7, 3, 5, 6]",
          D: "[12, 3, 10, 7, 11, 5, 6]"
        },
        ans: "A",
        exp: "3 swaps with 12 (the larger child), then with 11 (the larger of 7 and 11). Stopping after the first swap leaves 3 above 7 and 11.",
        ar: "القيمة الصغيرة تنزل كل مرة مكان الابن الأكبر حتى تستقر.",
        src: "slides 21-23"
      },
      {
        n: "6",
        q: "The maximum number of swaps made by one call MAX-HEAPIFY(A, 1) on a heap of 100 elements is",
        options: { A: "7", B: "50", C: "99", D: "6" },
        ans: "D",
        exp: "The value sinks at most from the root to a leaf: ⌊lg 100⌋ = 6 swaps.",
        ar: "أقصى عدد خطوات هو ارتفاع الشجرة.",
        src: "slides 27-28"
      },
      {
        n: "7",
        q: "The recurrence relation of MAX-HEAPIFY in the worst case is",
        options: {
          A: "T(n) = T(2n/3) + O(1)",
          B: "T(n) = T(n − 1) + O(1)",
          C: "T(n) = T(n/2) + O(n)",
          D: "T(n) = 2T(n/2) + O(1)"
        },
        ans: "A",
        exp: "It continues in one child's subtree, which has at most 2n/3 nodes, after constant work. The solution is O(lg n).",
        ar: "يكمل في فرع واحد فقط، وأكبر فرع ممكن فيه ثلثا العقد.",
        src: "slides 24-28"
      },
      {
        n: "8",
        q: "A heap has 23 nodes and its bottom level is exactly half full. The number of nodes in the left subtree of the root is",
        options: { A: "7", B: "15", C: "11", D: "12" },
        ans: "B",
        exp: "With h = 4: left = 2⁴ − 1 = 15 and right = 2³ − 1 = 7, and 1 + 15 + 7 = 23. The ratio 15/23 ≈ 0.65 approaches 2/3.",
        ar: "الفرع الأيسر ممتلئ وفيه 15، والأيمن أقصر بمستوى وفيه 7.",
        src: "slides 25-26"
      },
      {
        n: "9",
        q: "The result of BUILD-MAX-HEAP on A = [2, 9, 7, 6, 5, 8] is",
        options: {
          A: "[9, 8, 7, 6, 5, 2]",
          B: "[9, 2, 8, 6, 5, 7]",
          C: "[9, 6, 8, 2, 5, 7]",
          D: "[9, 6, 7, 2, 5, 8]"
        },
        ans: "C",
        exp: "i = 3: 7 and 8 swap. i = 2: no change. i = 1: 2 swaps with 9, then with 6. The sorted array is also a heap, but it is not what the algorithm produces.",
        ar: "نبدأ من آخر أب ونصعد. الترتيب التنازلي كومة صحيحة لكنه ليس ناتج الخوارزمية.",
        src: "slides 29-36"
      },
      {
        n: "10",
        q: "The asymptotically tight running time of BUILD-MAX-HEAP is",
        options: { A: "O(lg n)", B: "O(n²)", C: "O(n lg n)", D: "O(n)" },
        ans: "D",
        exp: "Most nodes are near the bottom, where MAX-HEAPIFY is cheap. O(n lg n) is a correct upper bound, but it is not tight.",
        ar: "حد n في اللوغاريتم صحيح لكنه غير محكم، والحد المحكم خطي.",
        src: "slides 37-39"
      },
      {
        n: "11",
        q: "In a heap with 40 elements, the number of nodes of height 2 is at most",
        options: { A: "20", B: "10", C: "4", D: "5" },
        ans: "D",
        exp: "⌈n / 2^{h+1}⌉ = ⌈40/8⌉ = 5. Using 2^h instead of 2^{h+1} gives 10.",
        ar: "نقسم على 2 أس الارتفاع زائد واحد، وليس على 2 أس الارتفاع.",
        src: "slides 38-39"
      },
      {
        n: "12",
        q: "In the analysis of BUILD-MAX-HEAP, the infinite sum ∑_{h=0}^{∞} h / 2^h equals to",
        options: { A: "1", B: "2", C: "∞", D: "1/2" },
        ans: "B",
        exp: "With x = 1/2: x / (1 − x)² = (1/2) / (1/4) = 2. Because the sum is a constant, the total is O(n).",
        ar: "المجموع ثابت، ولهذا يصبح الوقت الكلي خطيًا.",
        src: "slides 38-39"
      },
      {
        n: "13",
        q: "For n = 25, the first value of i used in the loop of BUILD-MAX-HEAP is",
        options: { A: "25", B: "12", C: "1", D: "13" },
        ans: "B",
        exp: "The loop starts at ⌊25/2⌋ = 12, the last parent. Node 13 is already a leaf, because Left(13) = 26 > 25.",
        ar: "نبدأ من آخر أب، والعقدة 13 ورقة.",
        src: "slides 15, 30"
      },
      {
        n: "14",
        q: "The max-heap A = [9, 6, 8, 2, 5, 7] after one iteration of the HEAPSORT loop is",
        options: {
          A: "[8, 6, 7, 2, 5, 9]",
          B: "[8, 7, 6, 2, 5, 9]",
          C: "[6, 8, 2, 5, 7, 9]",
          D: "[7, 6, 8, 2, 5, 9]"
        },
        ans: "A",
        exp: "Exchange 9 and 7, shrink the heap to 5 elements, then 7 swaps with 8. [7, 6, 8, 2, 5, 9] stops before MAX-HEAPIFY repairs the root.",
        ar: "ننقل الأكبر إلى النهاية، ثم نصلح الجذر.",
        src: "slides 40-47"
      },
      {
        n: "15",
        q: "For n = 50, the number of times the HEAPSORT loop calls MAX-HEAPIFY(A, 1) is",
        options: { A: "51", B: "50", C: "25", D: "49" },
        ans: "D",
        exp: "The loop runs for i = 50 down to 2: n − 1 = 49 times. 25 is the number of calls made by BUILD-MAX-HEAP.",
        ar: "الحلقة تتوقف عند 2، لأن العنصر الأخير يكون في مكانه.",
        src: "slides 40-41, 48"
      },
      {
        n: "16",
        q: "The time complexity of HEAPSORT on a sorted array of n integer values",
        options: { A: "O(n)", B: "O(n²)", C: "O(n lg n)", D: "O(lg n)" },
        ans: "C",
        exp: "BUILD-MAX-HEAP destroys the order, and the n − 1 calls to MAX-HEAPIFY are still needed. Only insertion sort becomes O(n) on sorted input.",
        ar: "كون المصفوفة مرتبة لا يفيد هنا، لأن بناء الكومة يغيّر الترتيب.",
        src: "slides 48, 50"
      },
      {
        n: "17",
        q: "If heap sort uses a min-heap instead of a max-heap, the array is sorted in",
        options: {
          A: "an arbitrary order",
          B: "descending order",
          C: "ascending order",
          D: "the original order"
        },
        ans: "B",
        exp: "The smallest element is moved to the end again and again, so the order is reversed.",
        ar: "الأصغر يذهب إلى النهاية كل مرة، فيكون الترتيب تنازليًّا.",
        src: "slides 12-13"
      },
      {
        n: "18",
        q: "Heap sort and merge sort both take O(n lg n). The advantage of heap sort is that",
        options: {
          A: "it does not compare elements",
          B: "it sorts in place",
          C: "it is stable",
          D: "its worst case is O(n)"
        },
        ans: "B",
        exp: "No extra array is needed, while merge sort needs one to merge. Heap sort is not stable, which is a disadvantage.",
        ar: "الترتيب بالكومة لا يحتاج إلى مصفوفة إضافية، لكنه غير مستقر.",
        src: "slide 50; Lecture 2, slides 45-46"
      },
      {
        n: "19",
        q: "With 0-based indexing and n = 15, the last parent of the heap is at index",
        options: { A: "14", B: "8", C: "7", D: "6" },
        ans: "D",
        exp: "⌊n/2⌋ − 1 = 7 − 1 = 6. 7 is the answer for 1-based indexing.",
        ar: "عند البدء من الصفر نطرح واحدًا من القانون المعتاد.",
        src: "slides 8, 49"
      },
      {
        n: "20",
        q: "A max-heap holds n > 3 distinct keys. The second largest key is located at",
        options: { A: "any leaf", B: "index n", C: "index 2 or index 3", D: "index 2 always" },
        ans: "C",
        exp: "Every node except the root has a larger parent, so only a child of the root can be second. Siblings are not ordered, so it may be on either side.",
        ar: "ثاني أكبر عنصر لا بد أن يكون ابنًا مباشرًا للجذر، يمينًا أو يسارًا.",
        src: "slides 11, 16"
      }
    ]
  },
  {
    id: "lec2",
    group: "amr",
    groupTitle: "Exam-Style — د. عمرو",
    title: "Lecture 2: Sorting in Linear Time",
    shortTitle: "Lec 2: Linear Sort",
    subtitle: "20 سؤال • ص 16 (الأسئلة) | ص 51–55 (الحلول)",
    questions: [
      {
        n: "1",
        q: "Counting sort runs on n integers in the range 0 to k = n². Its running time is",
        options: { A: "Θ(n³)", B: "Θ(n)", C: "Θ(n²)", D: "Θ(n lg n)" },
        ans: "C",
        exp: "Θ(n + k) = Θ(n + n²) = Θ(n²). It is linear only when k = O(n), so here a comparison sort is better.",
        ar: "المدى أكبر من n، فمصفوفة العد هي التي تسيطر على الوقت.",
        src: "slide 23"
      },
      {
        n: "2",
        q: "For A = [2, 0, 2, 1, 3, 2] and k = 3, the value of C[2] after the running-total loop of counting sort is",
        options: { A: "2", B: "5", C: "3", D: "6" },
        ans: "B",
        exp: "The counts are 1, 1, 3, 1 and the totals are 1, 2, 5, 6: five elements are ≤ 2. 3 is the count before accumulating.",
        ar: "بعد التجميع تصبح القيمة عدد العناصر الأصغر من أو تساوي 2.",
        src: "slides 16-18"
      },
      {
        n: "3",
        q: "The keys of an array are integers from 0 to 50. The size of the array C used by COUNTING-SORT is",
        options: { A: "50", B: "n", C: "n + 50", D: "51" },
        ans: "D",
        exp: "One counter for each value 0, 1, ..., 50, which is k + 1 = 51.",
        ar: "لا تنسَ الصفر، فعدد القيم الممكنة 51.",
        src: "slides 4, 17"
      },
      {
        n: "4",
        q: "For A = [1, 3, 0, 3, 2] and k = 3, the first assignment to the output array made by COUNTING-SORT is",
        options: { A: "B[2] = 1", B: "B[3] = 2", C: "B[5] = 3", D: "B[5] = 2" },
        ans: "B",
        exp: "The last loop starts at j = 5: A[5] = 2, and the totals are 1, 2, 3, 5, so C[2] = 3. B[2] = 1 is what a loop from j = 1 would do first.",
        ar: "الحلقة الأخيرة تبدأ من آخر المصفوفة، ومكان العنصر يعطيه العداد.",
        src: "slides 17-22"
      },
      {
        n: "5",
        q: "When COUNTING-SORT finishes, C[i] contains the number of elements",
        options: {
          A: "greater than i",
          B: "strictly less than i",
          C: "less than or equal to i",
          D: "equal to i"
        },
        ans: "B",
        exp: "Before the last loop it was the number of elements ≤ i. It is then decremented once for each element equal to i. The question says finishes, and this is the trap.",
        ar: "كل عنصر يوضع ينقص العداد واحدًا، فتبقى فقط العناصر الأصغر تمامًا.",
        src: "slide 22"
      },
      {
        n: "6",
        q: "For x = 3905 in base 10, digit 2 (digit 1 is the lowest) is",
        options: { A: "5", B: "9", C: "0", D: "3" },
        ans: "C",
        exp: "⌊3905/10⌋ mod 10 = 390 mod 10 = 0. Counting from the left gives 9, which is wrong.",
        ar: "نعد الخانات من اليمين. خانة العشرات هنا صفر.",
        src: "slide 6"
      },
      {
        n: "7",
        q: "The list 170, 45, 75, 90, 802, 24, 2, 66 after the first pass of radix sort is",
        options: {
          A: "2, 24, 45, 66, 75, 90, 170, 802",
          B: "170, 802, 2, 24, 45, 66, 75, 90",
          C: "170, 90, 802, 2, 24, 45, 75, 66",
          D: "90, 170, 2, 802, 24, 45, 75, 66"
        },
        ans: "C",
        exp: 'Sort by the last digit only, and keep ties in input order: 170 before 90, 802 before 2, 45 before 75. "90, 170, 2, 802" breaks stability.',
        ar: "نرتب حسب الآحاد فقط، والمتساوون يبقون بترتيبهم الأصلي.",
        src: "slides 25-28"
      },
      {
        n: "8",
        q: "Radix sort (base 10) is applied to integers from 0 to 99999. The number of calls to the stable sort is",
        options: { A: "10", B: "5", C: "99999", D: "lg n" },
        ans: "B",
        exp: "One pass per digit, and the largest key has d = 5 digits. 10 is the number of values per digit.",
        ar: "عدد المرات يساوي عدد الخانات، وليس عدد قيم الخانة.",
        src: "slides 25-26"
      },
      {
        n: "9",
        q: "n keys have d = lg n digits each, and every digit has k = 2 possible values. The time complexity of radix sort is",
        options: { A: "O(n²)", B: "O(n)", C: "O(lg n)", D: "O(n lg n)" },
        ans: "D",
        exp: "O(d(n + k)) = O(lg n · (n + 2)) = O(n lg n). Radix sort is linear only when d is a constant and k = O(n).",
        ar: "عدد الخانات هنا يكبر مع n، فلا يكون الوقت خطيًّا.",
        src: "slide 29"
      },
      {
        n: "10",
        q: "Which algorithm cannot be used as the per-digit sort inside radix sort?",
        options: { A: "Insertion sort", B: "Merge sort", C: "Counting sort", D: "Heap sort" },
        ans: "D",
        exp: "Each pass must be stable, and heap sort is not. The other three are stable, although counting sort is the usual choice.",
        ar: "كل مرور يجب أن يكون مستقرًّا، والترتيب بالكومة غير مستقر.",
        src: "slides 28, 46"
      },
      {
        n: "11",
        q: "Bucket sort uses n = 20 buckets. The key x = 0.37 is placed in the bucket",
        options: { A: "B7", B: "B8", C: "B3", D: "B37" },
        ans: "A",
        exp: "⌊20 · 0.37⌋ = ⌊7.4⌋ = 7. B3 would be right for n = 10.",
        ar: "نضرب في عدد الدلاء وهو 20 وليس 10، ثم نقرب للأسفل.",
        src: "slide 7"
      },
      {
        n: "12",
        q: "Bucket sort has n = 8 buckets, min = −10 and max = 30. The key x = 5 is placed in the bucket",
        options: { A: "B3", B: "B1", C: "B4", D: "B2" },
        ans: "A",
        exp: "⌊8 · (5 − (−10)) / (30 − (−10))⌋ = ⌊8 · 15/40⌋ = 3. Forgetting the shift by the minimum gives ⌊8 · 5/40⌋ = 1.",
        ar: "نطرح أصغر قيمة أولًا، ثم نقسم على المدى ونضرب في عدد الدلاء.",
        src: "slide 43"
      },
      {
        n: "13",
        q: "For n = 100 uniform keys in 100 buckets, the expected value of ∑ n_i² is",
        options: { A: "100", B: "199", C: "200", D: "10000" },
        ans: "B",
        exp: "E[∑ n_i²] = 2n − 1 = 199. 100 is ∑ n_i. 10000 is the worst case, with all keys in one bucket.",
        ar: "المجموع المتوقع لمربعات أحجام الدلاء هو ضعف n ناقص واحد.",
        src: "slide 38"
      },
      {
        n: "14",
        q: "In bucket sort with n buckets and n uniform keys, E[n_i²] for one bucket equals to",
        options: { A: "1 − 1/n", B: "1", C: "2 − 1/n", D: "2n − 1" },
        ans: "C",
        exp: "E[n_i²] = Var(n_i) + (E[n_i])² = (1 − 1/n) + 1. 1 − 1/n is only the variance, and 2n − 1 is the sum over all the buckets.",
        ar: "نجمع التباين ومربع المتوسط. التباين وحده لا يكفي.",
        src: "slides 36-38"
      },
      {
        n: "15",
        q: "For X ~ Binomial(10, 1/2), the variance Var(X) equals to",
        options: { A: "2.5", B: "25", C: "0.5", D: "5" },
        ans: "A",
        exp: "np(1 − p) = 10 · (1/2) · (1/2) = 2.5. 5 is the expected value np.",
        ar: "التباين يحتاج إلى الضرب في احتمال الفشل أيضًا.",
        src: "slides 10-11"
      },
      {
        n: "16",
        q: "If each bucket were sorted with merge sort instead of insertion sort, the worst-case time of bucket sort would be",
        options: { A: "O(n lg n)", B: "O(lg n)", C: "O(n²)", D: "O(n)" },
        ans: "A",
        exp: "The worst case puts all n keys in one bucket. Merge sort then takes O(n lg n), while insertion sort takes O(n²).",
        ar: "أسوأ حالة أن تقع كل المفاتيح في دلو واحد، فيصبح الوقت وقت الترتيب المستخدم داخله.",
        src: "slides 34, 39, 45"
      },
      {
        n: "17",
        q: "In the worst case, any algorithm that sorts n elements only by comparing pairs of keys needs",
        options: {
          A: "Ω(n) comparisons",
          B: "Ω(lg n) comparisons",
          C: "Ω(n lg n) comparisons",
          D: "Ω(n²) comparisons"
        },
        ans: "C",
        exp: "This is the lower bound for comparison sorts. It is a statement about the worst case: insertion sort can take O(n), but only in its best case.",
        ar: "هذا حد أدنى لكل خوارزميات المقارنة. النزول تحته يحتاج إلى معلومات إضافية عن المفاتيح.",
        src: "slides 13-14"
      },
      {
        n: "18",
        q: "Which comparison sort is in place and takes O(n lg n) time in the worst case?",
        options: { A: "Quicksort", B: "Insertion sort", C: "Merge sort", D: "Heap sort" },
        ans: "D",
        exp: "Merge sort has the time but needs an extra array. Quicksort is in place, but its worst case is O(n²).",
        ar: "نحتاج إلى الشرطين معًا، ولا يحققهما في الجدول إلا الترتيب بالكومة.",
        src: "slides 45-46"
      },
      {
        n: "19",
        q: "Which pair of algorithms is both stable and in place?",
        options: {
          A: "Heap sort and insertion sort",
          B: "Merge sort and counting sort",
          C: "Quicksort and heap sort",
          D: "Bubble sort and insertion sort"
        },
        ans: "D",
        exp: "Merge sort and counting sort are stable but need extra memory. Quicksort and heap sort are in place but not stable.",
        ar: "الترتيب بالفقاعات والإدراج يجمعان بين الصفتين، والباقي تنقصه واحدة.",
        src: "slides 46-47"
      },
      {
        n: "20",
        q: "The smallest key of an input is −7 and the largest is 4. After the shift, the count array of counting sort has",
        options: { A: "12 cells", B: "8 cells", C: "11 cells", D: "4 cells" },
        ans: "A",
        exp: "k = max − min = 4 − (−7) = 11, and the array is C[0..11], which has k + 1 = 12 cells. 11 is k itself.",
        ar: "المدى 11، لكن عدد الخانات يزيد واحدًا لأن العد يبدأ من الصفر.",
        src: "slides 17, 41"
      }
    ]
  },
  {
    id: "lec3",
    group: "amr",
    groupTitle: "Exam-Style — د. عمرو",
    title: "Lecture 3: Dynamic Programming and Greedy Algorithms",
    shortTitle: "Lec 3: DP & Greedy",
    subtitle: "20 سؤال • ص 18 (الأسئلة) | ص 56–60 (الحلول)",
    banner: "⚠️ تذكير: جزء الـ 0-1 Knapsack بالـ Dynamic Programming (slides 35–42) ملغي في الامتحان (للاطلاع فقط).",
    questions: [
      {
        n: "1",
        q: "The recurrence relation of the following algorithm is",
        codeTitle: "FIB",
        code: "Algorithm FIB(n)\nif n ≤ 1 then\n    return n\nreturn FIB(n − 1) + FIB(n − 2)",
        options: {
          A: "T(n) = T(n − 1) + T(n − 2) + O(1)",
          B: "T(n) = T(n − 1) + O(1)",
          C: "T(n) = 2T(n/2) + O(1)",
          D: "T(n) = T(n − 1) + O(n)"
        },
        ans: "A",
        exp: "Two recursive calls of sizes n − 1 and n − 2, then one addition. T(n − 1) + O(1) is the memoized version.",
        ar: "استدعاءان بحجمين مختلفين وعملية جمع واحدة.",
        src: "slides 9-10"
      },
      {
        n: "2",
        q: "On computing FIB(6) with the plain recursive algorithm, FIB(2) is called",
        options: { A: "8 times", B: "1 time", C: "5 times", D: "3 times" },
        ans: "C",
        exp: "Calls to FIB(6), (5), (4), (3), (2) number 1, 1, 2, 3, 5. This repetition is the overlap. With a table, FIB(2) is computed only once.",
        ar: "نفس المسألة تُحل 5 مرات، وهذا هو سبب البطء.",
        src: "slides 10, 13"
      },
      {
        n: "3",
        q: "From T(n) ≥ 2T(n − 2) + c, the lower bound on the running time of plain FIB(n) is",
        options: { A: "Ω(2^n)", B: "Ω(n²)", C: "Ω(2^{n/2})", D: "Ω(n)" },
        ans: "C",
        exp: "The size drops by 2 each time, so there are n/2 doublings. 2^n comes from T(n) ≤ 2T(n − 1) + c, and it is the upper bound.",
        ar: "الحجم ينقص اثنين كل مرة، فعدد مرات المضاعفة نصف n.",
        src: "slides 11-12"
      },
      {
        n: "4",
        q: "The running time of computing F(n) by plain recursion and by dynamic programming is respectively",
        options: {
          A: "O(n²) and O(lg n)",
          B: "O(2^n) and O(n)",
          C: "O(2^n) and O(n²)",
          D: "O(n lg n) and O(n)"
        },
        ans: "B",
        exp: "Plain recursion solves the same subproblems again and again. DP fills n + 1 cells with constant work each.",
        ar: "التخزين يحول الوقت من أسي إلى خطي.",
        src: "slides 12, 18-20"
      },
      {
        n: "5",
        q: "With memoization, the recurrence of MEMO-FIB-AUX becomes T(n) = T(n − 1) + O(1) because",
        options: {
          A: "the table is filled in O(1) time",
          B: "the call for n − 2 is deleted from the code",
          C: "the subproblems become independent",
          D: "the call for n − 2 finds its answer already in the table"
        },
        ans: "D",
        exp: "The call for n − 1 has already computed F(n − 2), so the second call returns in constant time. The call still exists in the code.",
        ar: "الاستدعاء الثاني ما زال موجودًا، لكنه يرجع فورًا بالقيمة المخزنة.",
        src: "slides 16-18"
      },
      {
        n: "6",
        q: "Dynamic programming is better than divide and conquer when the subproblems are",
        options: { A: "already sorted", B: "of equal sizes", C: "overlapping", D: "independent" },
        ans: "C",
        exp: "Storing answers helps only if they are needed again. For independent subproblems, as in merge sort, the table is never reused.",
        ar: "التخزين مفيد فقط إذا تكررت نفس المسألة الفرعية.",
        src: "slides 5, 13"
      },
      {
        n: "7",
        q: "A greedy algorithm makes its choice at each step",
        options: {
          A: "by trying all the combinations",
          B: "after solving all the subproblems",
          C: "before solving the subproblems",
          D: "and changes it later if it is not optimal"
        },
        ans: "C",
        exp: "It takes what looks best now and commits. Choosing after the subproblems are solved is dynamic programming.",
        ar: "الجشع يختار أولًا ولا يرجع، والبرمجة الديناميكية تحل أولًا ثم تختار.",
        src: "slide 23"
      },
      {
        n: "8",
        q: "GREEDY-CHANGE pays 87¢ using 25¢, 10¢, 5¢ and 1¢. The number of coins used is",
        options: { A: "8", B: "6", C: "5", D: "7" },
        ans: "B",
        exp: "3 × 25 = 75, then 1 × 10 = 85, then 2 × 1 = 87: 3 + 1 + 2 = 6 coins, with no 5¢.",
        ar: "ثلاث قطع من 25، ثم قطعة من 10، ثم قطعتان من 1.",
        src: "slide 24"
      },
      {
        n: "9",
        q: "The coins are 1, 5 and 8. For the amount 10, the number of coins given by the greedy rule and by the optimal solution is respectively",
        options: { A: "3 and 2", B: "2 and 3", C: "2 and 2", D: "3 and 3" },
        ans: "A",
        exp: 'Greedy takes 8 + 1 + 1. The optimum is 5 + 5. Greedy can never use fewer coins than the optimum, so "2 and 3" is impossible.',
        ar: "أكبر عملة أولًا ليست دائمًا الأفضل.",
        src: "slides 25-26"
      },
      {
        n: "10",
        q: "The coins are 1, 3 and 4, and the table of CHANGE-DP starts with C[0..5] = 0, 1, 2, 1, 1, 2. Then C[6] equals to",
        options: { A: "4", B: "2", C: "3", D: "1" },
        ans: "B",
        exp: "C[6] = 1 + min(C[5], C[3], C[2]) = 1 + min(2, 1, 2) = 2, from 3 + 3. 3 is the greedy answer, 4 + 1 + 1.",
        ar: "نطرح كل عملة ونأخذ أقل قيمة مخزنة ثم نضيف واحدًا.",
        src: "slides 25-26"
      },
      {
        n: "11",
        q: "For the amount n = 100 and r = 4 coin values, the body of the inner loop of CHANGE-DP runs",
        options: { A: "104 times", B: "400 times", C: "100 times", D: "10000 times" },
        ans: "B",
        exp: "The outer loop runs over 100 amounts and the inner loop over 4 coins: Θ(nr). The nested loops multiply, so 104 is wrong.",
        ar: "حلقتان متداخلتان، فنضرب العددين.",
        src: "slide 26"
      },
      {
        n: "12",
        q: "The fractional knapsack has W = 20 and the items (weight, value) = (10, 60), (8, 40), (10, 30). The maximum value is",
        options: { A: "106", B: "130", C: "100", D: "90" },
        ans: "A",
        exp: "The ratios are 6, 5, 3. Take 60 + 40 (load 18), then (2/10)·30 = 6. 100 is the 0-1 answer, and 130 takes everything (weight 28).",
        ar: "نأخذ الأعلى نسبة أولًا، ثم جزءًا من العنصر الأخير بقدر المساحة الباقية.",
        src: "slides 29-32"
      },
      {
        n: "13",
        q: "If the items are already sorted by v_i/w_i, the running time of FRACTIONAL-KNAPSACK is",
        options: { A: "O(nW)", B: "O(lg n)", C: "O(n lg n)", D: "O(n)" },
        ans: "D",
        exp: "Only the filling loop remains, with at most n iterations. O(n lg n) comes from the sort, and O(nW) is the 0-1 DP.",
        ar: "الترتيب هو الجزء المكلف، وبدونه تبقى حلقة واحدة.",
        src: "slides 29-30"
      },
      {
        n: "14",
        q: "The 0-1 knapsack has W = 10 and the items (weight, value) = (6, 66), (5, 50), (5, 50). The maximum value is",
        options: { A: "66", B: "106", C: "166", D: "100" },
        ans: "D",
        exp: "The two items of weight 5 fill the bag exactly. Greedy by ratio takes the first item (ratio 11) and gets stuck at 66. 106 is the fractional optimum.",
        ar: "العنصر الأعلى نسبة يترك مساحة فارغة، فالحل الأمثل يتركه.",
        src: "slides 33-36",
        badge: "مرجع • 0-1 Knapsack"
      },
      {
        n: "15",
        q: "In the 0-1 knapsack table, V[i − 1, w] = 9, V[i − 1, w − w_i] = 5 and v_i = 6, with w_i ≤ w. Then V[i, w] equals to",
        options: { A: "15", B: "9", C: "14", D: "11" },
        ans: "D",
        exp: "max(9, 6 + 5) = 11. 15 adds v_i to the wrong cell, V[i − 1, w], without paying for the weight.",
        ar: "نقارن بين ترك العنصر وأخذه. عند الأخذ نستخدم خانة السعة الباقية.",
        src: "slides 35-36",
        badge: "ملغي (slides 35–42)"
      },
      {
        n: "16",
        q: "The number of cells in the 0-1 knapsack table for n = 4 items and capacity W = 10 is",
        options: { A: "40", B: "44", C: "55", D: "50" },
        ans: "C",
        exp: "Row 0 and column 0 are included: (n + 1)(W + 1) = 5 · 11 = 55.",
        ar: "لا تنسَ الصف صفر والعمود صفر.",
        src: "slide 37",
        badge: "ملغي (slides 35–42)"
      },
      {
        n: "17",
        q: "In KNAPSACK-ITEMS, item i is taken when",
        options: {
          A: "V[i, c] = V[i − 1, c]",
          B: "w_i ≤ c",
          C: "v_i/w_i is the largest ratio",
          D: "V[i, c] ≠ V[i − 1, c]"
        },
        ans: "D",
        exp: "A different value means that allowing item i raised the best value. w_i ≤ c says only that the item fits, not that it was taken.",
        ar: "لو تغيرت القيمة عن الصف السابق فهذا يعني أن العنصر استُخدم.",
        src: "slides 41-42",
        badge: "ملغي (slides 35–42)"
      },
      {
        n: "18",
        q: "Solving the 0-1 knapsack by trying every subset of n items needs",
        options: { A: "O(2^n) subsets", B: "O(nW) subsets", C: "O(n²) subsets", D: "O(n lg n) subsets" },
        ans: "A",
        exp: "Each item is taken or left: 2 choices, n times. O(nW) is the number of table cells in the DP.",
        ar: "لكل عنصر احتمالان، فالعدد 2 أس n.",
        src: "slides 22, 34"
      },
      {
        n: "19",
        q: "Which of the following problems is not always solved optimally by a greedy algorithm?",
        options: {
          A: "Huffman coding",
          B: "0-1 knapsack",
          C: "Minimum spanning tree",
          D: "Fractional knapsack"
        },
        ans: "B",
        exp: "The best-ratio item may not belong to the optimal 0-1 solution. The other three have the greedy-choice property.",
        ar: "في هذه المسألة لا نستطيع أخذ جزء من العنصر، فيفشل الاختيار الجشع.",
        src: "slides 23, 33-34, 46"
      },
      {
        n: "20",
        q: "In CHANGE-DP, the array L[a] (the last coin used) is stored in order to",
        options: {
          A: "construct the solution itself, not only its value",
          B: "sort the coins in decreasing order",
          C: "reduce the running time from O(nr) to O(n)",
          D: "check the greedy-choice property"
        },
        ans: "A",
        exp: "C[n] gives only the number of coins. PRINT-COINS walks back through L to list them. This is step 4 of dynamic programming.",
        ar: "الجدول الأول يعطي العدد فقط، والثاني يخبرنا أي عملات استُخدمت.",
        src: "slides 15, 25-26"
      }
    ]
  },
  {
    id: "lec4",
    group: "amr",
    groupTitle: "Exam-Style — د. عمرو",
    title: "Lecture 4: Minimum Spanning Trees",
    shortTitle: "Lec 4: MST",
    subtitle: "20 سؤال • ص 20 (الأسئلة) | ص 60–64 (الحلول)",
    questions: [
      {
        n: "1",
        q: "The maximum number of edges in a simple undirected graph with 10 vertices is",
        options: { A: "9", B: "45", C: "100", D: "90" },
        ans: "B",
        exp: "V(V − 1)/2 = (10 · 9)/2 = 45. 90 counts every edge twice, and 9 is the number of edges of a spanning tree.",
        ar: "كل زوج من الرؤوس له حافة واحدة على الأكثر، فنقسم على 2.",
        src: "slide 5"
      },
      {
        n: "2",
        q: "An undirected graph has 17 edges. The sum of the degrees of all its vertices is",
        options: { A: "16", B: "34", C: "289", D: "17" },
        ans: "B",
        exp: "Every edge is counted at both of its ends: ∑ deg(v) = 2|E|. Prim's inner loop uses this fact.",
        ar: "كل حافة تُحسب مرتين، مرة عند كل طرف.",
        src: "slide 6"
      },
      {
        n: "3",
        q: "The space needed to store a graph as an adjacency matrix is",
        options: { A: "Θ(V²)", B: "Θ(E)", C: "Θ(V + E)", D: "Θ(V lg V)" },
        ans: "A",
        exp: "One cell for every pair of vertices, whether the edge exists or not. Θ(V + E) is the adjacency list.",
        ar: "المصفوفة تحجز خانة لكل زوج، حتى لو لم توجد حافة.",
        src: "slide 6"
      },
      {
        n: "4",
        q: "A connected graph has 20 vertices and 35 edges. How many edges must be deleted to get a spanning tree?",
        options: { A: "19", B: "16", C: "20", D: "15" },
        ans: "B",
        exp: "A spanning tree keeps V − 1 = 19 edges, so 35 − 19 = 16 are deleted. 15 is 35 − 20, which would leave a cycle.",
        ar: "يبقى 19 حافة فقط، والباقي يُحذف.",
        src: "slides 19-20"
      },
      {
        n: "5",
        q: "A graph with V vertices is acyclic and has exactly V − 1 edges. Then it is",
        options: {
          A: "possibly disconnected",
          B: "a graph with exactly one cycle",
          C: "a tree, so it is connected",
          D: "a complete graph"
        },
        ans: "C",
        exp: 'Any two of "connected", "acyclic" and "V − 1 edges" imply the third.',
        ar: "أي صفتين من الثلاث تضمنان الصفة الثالثة.",
        src: "slide 19"
      },
      {
        n: "6",
        q: "Graph H has these edges. The cost of its minimum spanning tree is",
        table: {
          headers: ["Edge", "A-C", "C-D", "A-B", "C-E", "B-D", "D-E", "B-C"],
          rows: [["Weight", "1", "2", "3", "4", "5", "6", "7"]]
        },
        options: { A: "10", B: "28", C: "12", D: "15" },
        ans: "A",
        exp: "5 vertices need 4 edges. Kruskal takes A-C 1, C-D 2, A-B 3 and C-E 4, which form no cycle: 1 + 2 + 3 + 4 = 10. 28 is the sum of all the edges.",
        ar: "نأخذ أصغر 4 حواف بشرط ألّا تكوّن دورة.",
        src: "slides 27-29"
      },
      {
        n: "7",
        q: "In graph H above, the first edge rejected by Kruskal's algorithm is",
        options: { A: "B-D", B: "B-C", C: "D-E", D: "C-E" },
        ans: "A",
        exp: "After A-C, C-D, A-B and C-E, all the vertices are in one tree. B-D 5 is the next edge, and FIND-SET(B) = FIND-SET(D).",
        ar: "الحافة التالية بعد اكتمال الشجرة طرفاها في نفس المجموعة، فتُرفض.",
        src: "slides 28-30"
      },
      {
        n: "8",
        q: "Prim's algorithm runs on graph H above from the root B. The vertices are extracted in the order",
        options: {
          A: "B, A, C, D, E",
          B: "B, A, C, E, D",
          C: "B, D, C, A, E",
          D: "A, C, D, B, E"
        },
        ans: "A",
        exp: "From B the keys are A 3, D 5, C 7. A lowers C to 1, then C lowers D to 2 and E to 4. So D (2) comes before E (4).",
        ar: "في كل خطوة نسحب الرأس صاحب أصغر مفتاح بعد التحديث.",
        src: "slides 33-36"
      },
      {
        n: "9",
        q: "In the same Prim run (graph H, root B), E.key and E.π at the moment E is extracted are",
        options: { A: "4 and D", B: "6 and D", C: "∞ and NIL", D: "4 and C" },
        ans: "D",
        exp: "C sets E.key = 4. When D joins, w(D, E) = 6 is not smaller than 4, so nothing changes.",
        ar: "المفتاح يتغير فقط إذا وجدنا حافة أخف.",
        src: "slides 33-36"
      },
      {
        n: "10",
        q: "In graph H above, the light edge of the cut S = {A, B}, V − S = {C, D, E} is",
        options: { A: "C-D", B: "A-B", C: "A-C", D: "B-D" },
        ans: "C",
        exp: "The crossing edges are A-C 1, B-D 5 and B-C 7. C-D and A-B do not cross the cut, because both ends are on the same side.",
        ar: "نبحث فقط بين الحواف التي تعبر من جهة إلى الجهة الأخرى.",
        src: "slide 25"
      },
      {
        n: "11",
        q: "If the edges are already sorted by weight, the running time of Kruskal's algorithm on a connected graph is",
        options: { A: "O(V²)", B: "O(V lg V)", C: "O(E lg V)", D: "O(E α(V))" },
        ans: "D",
        exp: "Without the O(E lg E) sort, only the disjoint-set operations remain. They cost O((V + E) α(V)) = O(E α(V)).",
        ar: "الترتيب هو الجزء المسيطر، وبدونه يبقى وقت المجموعات المنفصلة فقط.",
        src: "slides 16, 31"
      },
      {
        n: "12",
        q: "A graph has 9 vertices and 14 edges. The test in line 6 of MST-KRUSKAL, FIND-SET(u) ≠ FIND-SET(v), calls FIND-SET",
        options: { A: "14 times", B: "8 times", C: "28 times", D: "9 times" },
        ans: "C",
        exp: "The test runs once for each edge and calls FIND-SET twice: 2|E| = 28. 8 is the number of UNION operations, V − 1.",
        ar: "كل حافة تحتاج إلى استدعاءين، واحد لكل طرف.",
        src: "slide 31"
      },
      {
        n: "13",
        q: "With union by rank only, the height of a tree in a disjoint-set forest of 100 elements is at most",
        options: { A: "7", B: "6", C: "10", D: "99" },
        ans: "B",
        exp: "The height is at most ⌊lg n⌋ = ⌊6.64⌋ = 6. 99 can happen only without the heuristic.",
        ar: "الاتحاد حسب الرتبة يحافظ على شجرة قصيرة ارتفاعها لوغاريتمي.",
        src: "slide 12"
      },
      {
        n: "14",
        q: "The path from x to the root is x → w → v → u. After FIND-SET(x) with path compression, a second FIND-SET(x) follows",
        options: { A: "lg n pointers", B: "3 pointers", C: "2 pointers", D: "1 pointer" },
        ans: "D",
        exp: "The first call makes x, w and v point directly to the root u. The ranks do not change.",
        ar: "بعد الاستدعاء الأول يشير كل من في المسار إلى الجذر مباشرة.",
        src: "slide 14"
      },
      {
        n: "15",
        q: "With the linked-list representation, if every UNION appends the longer list, n MAKE-SET and n − 1 UNION operations take",
        options: { A: "Θ(n lg n)", B: "Θ(n α(n))", C: "Θ(n)", D: "Θ(n²)" },
        ans: "D",
        exp: "The pointer updates are 1 + 2 + ... + (n − 1) = n(n − 1)/2. n α(n) belongs to the forest with both heuristics.",
        ar: "عدد التحديثات متسلسلة حسابية مجموعها تربيعي.",
        src: "slide 11"
      },
      {
        n: "16",
        q: "The running time of Prim's algorithm with a Fibonacci heap is",
        options: { A: "O(E + V lg V)", B: "O(V²)", C: "O(E lg V)", D: "O(E lg E)" },
        ans: "A",
        exp: "DECREASE-KEY costs O(1) amortized, so the edges cost O(E) and the V extractions cost O(V lg V). O(E lg V) is the binary heap, and O(V²) is the array.",
        ar: "تخفيض المفتاح يصبح ثابتًا في المتوسط، فيختفي اللوغاريتم من حد الحواف.",
        src: "slide 40"
      },
      {
        n: "17",
        q: "A connected graph has 12 vertices and 30 edges. The number of EXTRACT-MIN operations made by Prim's algorithm is",
        options: { A: "60", B: "11", C: "12", D: "30" },
        ans: "C",
        exp: "Every vertex, the root included, is extracted exactly once. 11 is the number of tree edges, and 60 is 2|E|, the number of inner-loop iterations.",
        ar: "كل رأس يُسحب مرة واحدة، والجذر أيضًا.",
        src: "slides 37-39"
      },
      {
        n: "18",
        q: "Which statement about Kruskal and Prim is correct?",
        options: {
          A: "Kruskal uses a min-priority queue, while Prim uses disjoint sets",
          B: "Kruskal grows one tree, while Prim grows a forest",
          C: "Kruskal grows a forest, while Prim grows one tree",
          D: "Kruskal is greedy, while Prim is dynamic programming"
        },
        ans: "C",
        exp: "Both are greedy. Kruskal joins trees by using disjoint sets, and Prim adds one vertex at a time by using a priority queue.",
        ar: "الأولى تدمج أشجارًا متفرقة، والثانية توسع شجرة واحدة.",
        src: "slides 26, 42"
      },
      {
        n: "19",
        q: "The reverse-delete algorithm considers the edges in",
        options: {
          A: "increasing order, and adds an edge if it forms no cycle",
          B: "decreasing order, and adds an edge if it forms no cycle",
          C: "increasing order, and deletes an edge if the graph stays connected",
          D: "decreasing order, and deletes an edge if the graph stays connected"
        },
        ans: "D",
        exp: "It starts from the whole graph and removes the heaviest edges first. Increasing order with adding is Kruskal.",
        ar: "نبدأ بكل الحواف ونحذف الأثقل بشرط أن يبقى الرسم متصلًا.",
        src: "slide 26"
      },
      {
        n: "20",
        q: "A triangle graph has the edge weights 1, 2 and 2. The number of different minimum spanning trees is",
        options: { A: "1", B: "2", C: "3", D: "0" },
        ans: "B",
        exp: "The edge of weight 1 is taken with either edge of weight 2. Both trees cost 3. The graph has 3 spanning trees, but the one with 2 + 2 = 4 is not minimum.",
        ar: "تساوي وزنين يعطي شجرتين مختلفتين بنفس التكلفة.",
        src: "slides 20, 24"
      }
    ]
  },
  {
    id: "lec5",
    group: "amr",
    groupTitle: "Exam-Style — د. عمرو",
    title: "Lecture 5: Huffman Codes",
    shortTitle: "Lec 5: Huffman Codes",
    subtitle: "20 سؤال • ص 22 (الأسئلة) | ص 64–68 (الحلول)",
    questions: [
      {
        n: "1",
        q: "The number of bits per character needed by a fixed-length code for 100 different symbols is",
        options: { A: "6", B: "7", C: "100", D: "8" },
        ans: "B",
        exp: "⌈lg 100⌉ = 7, because 2⁶ = 64 patterns are not enough and 2⁷ = 128 are.",
        ar: "نقرب للأعلى، لأن 64 نمطًا لا تكفي.",
        src: "slides 4, 12"
      },
      {
        n: "2",
        q: "In a fixed-length code for 10 symbols, the number of unused bit patterns is",
        options: { A: "4", B: "10", C: "6", D: "22" },
        ans: "C",
        exp: "⌈lg 10⌉ = 4 bits give 2⁴ = 16 patterns, so 16 − 10 = 6 are wasted. 4 is the number of bits.",
        ar: "أربع خانات تعطي 16 نمطًا، ونستخدم منها 10 فقط.",
        src: "slide 12"
      },
      {
        n: "3",
        q: "Which of the following sets of codewords is not a prefix code?",
        options: {
          A: "{0, 10, 101, 11}",
          B: "{0, 10, 110, 111}",
          C: "{00, 01, 10, 11}",
          D: "{1, 01, 001, 000}"
        },
        ans: "A",
        exp: "10 is a prefix of 101. In the other sets, no codeword starts with another codeword. A fixed-length code is always a prefix code.",
        ar: "نبحث عن كلمة تبدأ بكلمة أخرى كاملة. هنا 101 تبدأ بـ 10.",
        src: "slides 8-9"
      },
      {
        n: "4",
        q: "Three characters have frequencies 20, 10, 5 and codeword lengths 1, 2, 2. The cost B(T) is",
        options: { A: "50", B: "45", C: "70", D: "35" },
        ans: "A",
        exp: "20·1 + 10·2 + 5·2 = 50. 35 is only the sum of the frequencies, and 70 uses length 2 for all the characters.",
        ar: "نضرب تكرار كل حرف في طول كلمته ثم نجمع.",
        src: "slide 11"
      },
      {
        n: "5",
        q: "Huffman's algorithm runs on a:12, b:5, c:9, d:20, e:7. The frequency of the first merged node is",
        options: { A: "21", B: "14", C: "12", D: "17" },
        ans: "C",
        exp: "The two smallest frequencies are b:5 and e:7, so 5 + 7 = 12. The position in the list does not matter: a and b, the first two characters, would give 17.",
        ar: "ندمج أصغر تكرارين، وليس أول حرفين في القائمة.",
        src: "slides 14-16"
      },
      {
        n: "6",
        q: "The total cost B(T) of the Huffman code for a:12, b:5, c:9, d:20, e:7 is",
        options: { A: "118", B: "159", C: "106", D: "53" },
        ans: "A",
        exp: "The merged nodes are 12, 21, 32 and 53, and their sum is 118. 159 is the 3-bit fixed code (53 · 3), and 53 is only the sum of the frequencies.",
        ar: "مجموع تكرارات العقد المدمجة يساوي التكلفة الكلية.",
        src: "slides 11, 14-17"
      },
      {
        n: "7",
        q: "In the Huffman code for a:12, b:5, c:9, d:20, e:7, the length of the codeword of d is",
        options: { A: "3", B: "2", C: "1", D: "4" },
        ans: "B",
        exp: "d:20 is merged with a node of frequency 12 to form 32, and 32 is merged into the root: depth 2. The most frequent character does not always get 1 bit.",
        ar: "الحرف الأكثر تكرارًا قريب من الجذر، لكن ليس شرطًا أن يكون طوله 1.",
        src: "slides 14-17"
      },
      {
        n: "8",
        q: "With the lecture's code a = 0, b = 101, c = 100, d = 111, e = 1101, f = 1100, the bits 10011010111 are decoded as",
        options: { A: "c e a d", B: "b e a d", C: "c f a d", D: "c d a d" },
        ans: "A",
        exp: "100 | 1101 | 0 | 111. After 100, the bits 110 are not yet a codeword, so we continue to 1101.",
        ar: "نقرأ من اليسار، وعند أول كلمة كاملة نكتب الحرف ونبدأ من جديد.",
        src: "slides 17-18"
      },
      {
        n: "9",
        q: 'With the same code, the number of bits needed to encode the word "bed" is',
        options: { A: "24", B: "10", C: "9", D: "11" },
        ans: "B",
        exp: "b = 101 (3), e = 1101 (4), d = 111 (3): 10 bits. 9 is the fixed-length code. A short text of rare characters can be longer with Huffman.",
        ar: "نجمع أطوال الكلمات. هنا الناتج أكبر من الكود الثابت لأن الحروف نادرة.",
        src: "slides 17-18"
      },
      {
        n: "10",
        q: "For the 100,000-character file, the code uses 224,000 bits instead of 300,000. The saving is about",
        options: { A: "76%", B: "25%", C: "75%", D: "34%" },
        ans: "B",
        exp: "1 − 224/300 ≈ 25.3%. 75% is the part that remains, and 34% divides by the new size instead of the old one.",
        ar: "نقسم الفرق على الحجم القديم، وليس على الجديد.",
        src: "slide 17"
      },
      {
        n: "11",
        q: "For n = 10 characters, the total number of EXTRACT-MIN operations made by HUFFMAN(C) is",
        options: { A: "20", B: "18", C: "9", D: "19" },
        ans: "D",
        exp: "Two in each of the n − 1 = 9 iterations, plus the final one that returns the root: 18 + 1 = 19.",
        ar: "اثنتان في كل دورة، ثم واحدة أخيرة لإرجاع الجذر.",
        src: "slides 23-24"
      },
      {
        n: "12",
        q: "If Q is an unsorted array, where EXTRACT-MIN takes O(n) and INSERT takes O(1), the running time of HUFFMAN becomes",
        options: { A: "O(n lg n)", B: "O(2^n)", C: "O(n²)", D: "O(n)" },
        ans: "C",
        exp: "The loop runs n − 1 times with two O(n) extractions each. O(n lg n) needs the binary min-heap.",
        ar: "كل دورة تكلف وقتًا خطيًا، وعدد الدورات خطي، فالناتج تربيعي.",
        src: "slides 23-24"
      },
      {
        n: "13",
        q: "The frequencies are not sorted. If we sort them first and then use the two FIFO queues, the total time is",
        options: { A: "O(n²)", B: "O(n)", C: "O(lg n)", D: "O(n lg n)" },
        ans: "D",
        exp: "O(n lg n) for the sort plus Θ(n) for the queues. The Θ(n) bound is only for frequencies that arrive sorted.",
        ar: "الترتيب هو الذي يسيطر. الوقت الخطي فقط لو كانت مرتبة من البداية.",
        src: "slides 25-26"
      },
      {
        n: "14",
        q: "HUFFMAN-SORTED runs on the frequencies 2, 3, 4, 7. The nodes that enter Q2 are, in order",
        options: { A: "5, 9, 12", B: "5, 11, 16", C: "5, 9, 16", D: "5, 7, 16" },
        ans: "C",
        exp: "2 + 3 = 5. Then the fronts are 4 and 5: 4 + 5 = 9. Then 7 + 9 = 16. Merging 4 with 7 gives 11, which ignores the node 5 in Q2.",
        ar: "في كل خطوة نقارن مقدمة الطابورين ونأخذ الأصغر.",
        src: "slides 25-26"
      },
      {
        n: "15",
        q: "With the lecture's code (a = 0, b = 101, c = 100, d = 111, e = 1101, f = 1100), HUFFMAN-DECODE reads 110001011000. The number of characters written is",
        options: { A: "6", B: "5", C: "12", D: "4" },
        ans: "B",
        exp: "1100 | 0 | 101 | 100 | 0 gives f a b c a. The pointer returns to the root once for each character, not once for each bit.",
        ar: "نرجع إلى الجذر مرة لكل حرف، وعدد الحروف هنا 5.",
        src: "slides 27-29"
      },
      {
        n: "16",
        q: "The frequencies are 1, 2, 4, 8, 16. The length of the longest Huffman codeword is",
        options: { A: "2", B: "5", C: "3", D: "4" },
        ans: "D",
        exp: "Every merge takes the last merged node with the next character: 3, 7, 15, 31. This gives a chain with 4 merges, so the two rarest characters are at depth 4.",
        ar: "الشجرة تصبح سلسلة، وعمقها يساوي عدد عمليات الدمج.",
        src: "slides 14-16"
      },
      {
        n: "17",
        q: "If n = 2^k characters all have the same frequency, then the Huffman code, compared with the fixed-length code, uses",
        options: {
          A: "more bits",
          B: "half of the bits",
          C: "fewer bits",
          D: "the same number of bits"
        },
        ans: "D",
        exp: "The tree is perfect, so every codeword has length k = lg n. Huffman saves bits only when the frequencies differ.",
        ar: "لا يوجد حرف أكثر تكرارًا، فلا توجد فرصة للتوفير.",
        src: "slides 4, 12-15"
      },
      {
        n: "18",
        q: "The number of internal nodes in a Huffman tree with 26 characters is",
        options: { A: "25", B: "51", C: "26", D: "52" },
        ans: "A",
        exp: "Each of the n − 1 = 25 iterations creates one internal node. 51 is the total number of nodes, 26 + 25.",
        ar: "كل عملية دمج تنشئ عقدة داخلية واحدة.",
        src: "slides 22-24"
      },
      {
        n: "19",
        q: "Which of the following algorithm design technique is used in Huffman coding",
        options: {
          A: "Divide and Conquer",
          B: "Brute force",
          C: "Greedy method",
          D: "Dynamic programming"
        },
        ans: "C",
        exp: "At each step it merges the two least frequent nodes and never undoes the choice. The tree is built bottom up, but no table of subproblems is stored.",
        ar: "يأخذ أفضل اختيار حالي ولا يرجع عنه، وهذا هو الأسلوب الجشع.",
        src: "slides 5, 14-15"
      },
      {
        n: "20",
        q: "The number of bits needed for the text BANANA with a Huffman code is",
        options: { A: "12", B: "48", C: "6", D: "9" },
        ans: "D",
        exp: "A:3, N:2, B:1. The merges are 1 + 2 = 3 and 3 + 3 = 6, so B(T) = 9: A has 1 bit, N and B have 2 bits. 12 is the 2-bit fixed code, and 48 is ASCII.",
        ar: "الحرف المتكرر 3 مرات يأخذ خانة واحدة، والباقي خانتين.",
        src: "slides 4, 14-17"
      }
    ]
  }
);
