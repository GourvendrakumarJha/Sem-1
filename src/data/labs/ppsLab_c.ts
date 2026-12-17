import type { LabExperiment } from '../types'

export const PPS_C_EXPERIMENTS: LabExperiment[] = [
  {
    id: 'LE-1',
    title: 'Algorithmic Logic & Basic I/O (Area of Shapes)',
    mappedCO: 'CO1, CO2',
    lsos: [
      'LSO 1.1: Construct flowcharts to represent algorithmic steps.',
      'LSO 1.2: Apply type casting and data types for accurate numerical results.',
      'LSO 1.3: Apply standard I/O functions in C programs.',
    ],
    aim: 'Write a C program to compute the area of a circle, triangle, and rectangle using explicit type casting (`(double)`), accompanied by a flowchart.',
    quip: 'Without `(double)`, `1 / 2` in C evaluates to `0` — congrats, your triangle just vanished into the void!',
    principle:
      '**ASCII Flowchart:** `[START]` → `/Input r, b, h, l, w/` → `[areaC = PI*r*r; areaT = 0.5*(double)b*h; areaR = (double)l*w]` → `/Print 3 areas/` → `[STOP]`.',
    code: [
      {
        title: 'le01_areas.c — Area of Circle, Triangle & Rectangle',
        language: 'c',
        code: String.raw`#include <stdio.h>

#define PI 3.14159265

int main(void) {
    int radius, base, height, length, width;

    printf("Enter circle radius (int): ");
    if (scanf("%d", &radius) != 1) return 1;

    printf("Enter triangle base and height (ints): ");
    if (scanf("%d %d", &base, &height) != 2) return 1;

    printf("Enter rectangle length and width (ints): ");
    if (scanf("%d %d", &length, &width) != 2) return 1;

    /* Explicit type casting avoids integer truncation */
    double circleArea = PI * (double)radius * radius;
    double triangleArea = (double)(base * height) / 2.0;
    double rectArea = (double)length * width;

    printf("\nCircle Area    = %.2f\n", circleArea);
    printf("Triangle Area  = %.2f\n", triangleArea);
    printf("Rectangle Area = %.2f\n", rectArea);
    return 0;
}`,
        output: String.raw`Enter circle radius (int): 7
Enter triangle base and height (ints): 5 3
Enter rectangle length and width (ints): 8 4

Circle Area    = 153.94
Triangle Area  = 7.50
Rectangle Area = 32.00`,
      },
    ],
    viva: [
      { q: 'Why does `5 / 2` give `2` in C?', a: 'Both operands are `int`, so C performs **integer division** and truncates the fractional part. Cast one operand: `(double)5 / 2` → `2.5`!' },
    ],
  },
  {
    id: 'LE-2',
    title: 'Decision Making: Student Grading & Fee Waiver',
    mappedCO: 'CO1, CO2',
    lsos: [
      'LSO 2.1: Implement conditional statements for decision making.',
      'LSO 2.2: Use switch-case statements for multiway branching.',
    ],
    aim: 'Build a Student Grading (`if-else` ladder) and Fee-Waiver Classification (`switch-case`) system.',
    quip: 'Forget a single `break;` inside `switch` and every student accidentally gets a 100% waiver (the dean will cry).',
    code: [
      {
        title: 'le02_grading_waiver.c',
        language: 'c',
        code: String.raw`#include <stdio.h>

int main(void) {
    float marks;
    int category;
    char grade;
    int waiver = 0;

    printf("Enter marks (0-100): ");
    if (scanf("%f", &marks) != 1 || marks < 0 || marks > 100) {
        printf("Invalid marks!\n");
        return 1;
    }

    /* if-else ladder for grading */
    if (marks >= 90)      grade = 'O';
    else if (marks >= 80) grade = 'A';
    else if (marks >= 70) grade = 'B';
    else if (marks >= 60) grade = 'C';
    else if (marks >= 40) grade = 'P';
    else                  grade = 'F';

    printf("Category (1=Gen, 2=EWS/OBC, 3=SC/ST, 4=Merit): ");
    if (scanf("%d", &category) != 1) return 1;

    /* switch-case for fee waiver */
    switch (category) {
        case 1: waiver = 0;   break;
        case 2: waiver = 50;  break;
        case 3: waiver = 100; break;
        case 4: waiver = (marks >= 90) ? 75 : 25; break;
        default:
            printf("Unknown category! Assuming 0%% waiver.\n");
            waiver = 0;
    }

    printf("\nGrade: %c | Status: %s | Fee Waiver: %d%%\n",
           grade, (grade == 'F') ? "FAIL" : "PASS", waiver);
    return 0;
}`,
        output: String.raw`Enter marks (0-100): 92
Category (1=Gen, 2=EWS/OBC, 3=SC/ST, 4=Merit): 4

Grade: O | Status: PASS | Fee Waiver: 75%`,
      },
    ],
    viva: [
      { q: 'Can you put a `float` variable inside `switch(x)` in C?', a: '**No!** `switch` strictly accepts integer types (`int`, `char`, `enum`).' },
    ],
  },
  {
    id: 'LE-3',
    title: 'Iterative Problem Solving: Primes & Fibonacci',
    mappedCO: 'CO1, CO2',
    lsos: [
      'LSO 3.1: Apply iterative logic to numerical problems.',
      'LSO 3.2: Formulate looping methods to generate sequential patterns.',
    ],
    aim: 'Using `for` and `while` loops: (i) print all prime numbers from $1$ to $N$, and (ii) print the first $N$ Fibonacci terms.',
    quip: 'Remember: `1` is **NOT** prime — external examiners check that first!',
    code: [
      {
        title: 'le03_primes_fibo.c',
        language: 'c',
        code: String.raw`#include <stdio.h>

int main(void) {
    int n;
    printf("Enter N: ");
    if (scanf("%d", &n) != 1 || n < 1) return 1;

    /* (i) Primes between 1 and N using for loop */
    printf("\nPrimes up to %d: ", n);
    for (int num = 2; num <= n; num++) {
        int isPrime = 1;
        for (int d = 2; d * d <= num; d++) {
            if (num % d == 0) {
                isPrime = 0;
                break;
            }
        }
        if (isPrime) printf("%d ", num);
    }

    /* (ii) First N Fibonacci terms using while loop */
    printf("\nFibonacci (%d terms): ", n);
    long long a = 0, b = 1;
    int count = 0;
    while (count < n) {
        printf("%lld ", a);
        long long next = a + b;
        a = b;
        b = next;
        count++;
    }
    printf("\n");
    return 0;
}`,
        output: String.raw`Enter N: 10

Primes up to 10: 2 3 5 7
Fibonacci (10 terms): 0 1 1 2 3 5 8 13 21 34`,
      },
    ],
    viva: [
      { q: 'Why stop the prime-divisor loop at `d * d <= num`?', a: 'If `num` has a factor $> \\sqrt{\\text{num}}$, its partner factor MUST be $\\le \\sqrt{\\text{num}}$ — drops inner loop from $O(n)$ to $O(\\sqrt{n})$!' },
    ],
  },
  {
    id: 'LE-4',
    title: '1-D Array Operations (Min, Max & Average)',
    mappedCO: 'CO2',
    lsos: ['LSO 4.1: Implement a single-dimensional array for the given problem.'],
    aim: 'Find (i) maximum and minimum elements via linear search, and (ii) average of elements in a 1-D array.',
    quip: 'Never initialize `max = 0` — what if the user types `{-5, -2, -9}`?! Always start with `max = min = arr[0]`!',
    code: [
      {
        title: 'le04_array_stats.c',
        language: 'c',
        code: String.raw`#include <stdio.h>

int main(void) {
    int n;
    printf("Enter number of elements (1-100): ");
    if (scanf("%d", &n) != 1 || n < 1 || n > 100) return 1;

    int arr[100];
    printf("Enter %d integers: ", n);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &arr[i]) != 1) return 1;
    }

    int minVal = arr[0], maxVal = arr[0];
    int minIdx = 0, maxIdx = 0;
    long long sum = 0;

    for (int i = 0; i < n; i++) {
        if (arr[i] < minVal) { minVal = arr[i]; minIdx = i; }
        if (arr[i] > maxVal) { maxVal = arr[i]; maxIdx = i; }
        sum += arr[i];
    }

    printf("\nMin = %d (index %d)\n", minVal, minIdx);
    printf("Max = %d (index %d)\n", maxVal, maxIdx);
    printf("Average = %.2f\n", (double)sum / n);
    return 0;
}`,
        output: String.raw`Enter number of elements (1-100): 5
Enter 5 integers: 14 -3 27 8 4

Min = -3 (index 1)
Max = 27 (index 2)
Average = 10.00`,
      },
    ],
    viva: [
      { q: 'What is the time complexity of finding min & max in an unsorted array?', a: '$O(n)$ (one single linear pass!).' },
    ],
  },
  {
    id: 'LE-5',
    title: 'Matrix Manipulation (Multiplication & Transpose)',
    mappedCO: 'CO2',
    lsos: ['LSO 5.1: Perform operations on multi-dimensional arrays.'],
    aim: 'Perform (i) Matrix Multiplication $C = A \\times B$ and (ii) Transpose $A^T$ using 2-D arrays.',
    quip: 'Math–I says hi! Remember `c1 == r2`, and ALWAYS initialize `C[i][j] = 0` before accumulating!',
    code: [
      {
        title: 'le05_matrices.c',
        language: 'c',
        code: String.raw`#include <stdio.h>

#define MAX 10

void printMatrix(int m[MAX][MAX], int r, int c) {
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) printf("%5d", m[i][j]);
        printf("\n");
    }
}

int main(void) {
    int r1, c1, r2, c2;
    int A[MAX][MAX], B[MAX][MAX], C[MAX][MAX], T[MAX][MAX];

    printf("Rows & cols of A: ");
    if (scanf("%d %d", &r1, &c1) != 2) return 1;
    printf("Enter A (%dx%d):\n", r1, c1);
    for (int i = 0; i < r1; i++)
        for (int j = 0; j < c1; j++) scanf("%d", &A[i][j]);

    printf("Rows & cols of B: ");
    if (scanf("%d %d", &r2, &c2) != 2) return 1;
    printf("Enter B (%dx%d):\n", r2, c2);
    for (int i = 0; i < r2; i++)
        for (int j = 0; j < c2; j++) scanf("%d", &B[i][j]);

    /* (i) Matrix Multiplication */
    if (c1 != r2) {
        printf("\nCannot multiply: cols of A (%d) != rows of B (%d)!\n", c1, r2);
    } else {
        for (int i = 0; i < r1; i++) {
            for (int j = 0; j < c2; j++) {
                C[i][j] = 0;
                for (int k = 0; k < c1; k++) C[i][j] += A[i][k] * B[k][j];
            }
        }
        printf("\nA x B (%dx%d):\n", r1, c2);
        printMatrix(C, r1, c2);
    }

    /* (ii) Transpose of A */
    for (int i = 0; i < r1; i++)
        for (int j = 0; j < c1; j++) T[j][i] = A[i][j];

    printf("\nTranspose of A (%dx%d):\n", c1, r1);
    printMatrix(T, c1, r1);
    return 0;
}`,
        output: String.raw`A x B (2x2):
   19   22
   43   50

Transpose of A (2x2):
    1    3
    2    4`,
      },
    ],
    viva: [
      { q: 'How are 2-D arrays stored in C memory?', a: '**Row-major order** — all elements of row 0 sit consecutively, then row 1, etc. Time complexity of $n\\times n$ multiplication is $O(n^3)$.' },
    ],
  },
  {
    id: 'LE-6',
    title: 'Pointer Arithmetic & Strings',
    mappedCO: 'CO2, CO3',
    lsos: [
      'LSO 6.1: Apply pointer arithmetic to traverse and manipulate string elements.',
      'LSO 6.2: Design a string reversal algorithm using pointer-based swapping logic.',
    ],
    aim: 'Using pointers: (i) reverse a string in-place, and (ii) count vowels and consonants.',
    quip: 'Syllabus plot-twist! Page 29 writes “without using pointer arithmetic” in the bullet while LSO 6.1, LSO 6.2, the title, and sub-task (ii) ALL ask for pointers—clearly a typo for “without using library functions (`strrev`)”! Below uses genuine pointers (note: for pure index version, swap `s[i]` with `s[n-1-i]`).',
    code: [
      {
        title: 'le06_pointer_strings.c',
        language: 'c',
        code: String.raw`#include <stdio.h>
#include <ctype.h>

void reverseString(char *str) {
    char *left = str;
    char *right = str;
    while (*right != '\0') right++;
    if (right == left) return;
    right--; /* step back from '\0' to last char */

    while (left < right) {
        char tmp = *left;
        *left = *right;
        *right = tmp;
        left++;
        right--;
    }
}

void countVowelsConsonants(const char *str, int *vowels, int *consonants) {
    *vowels = 0;
    *consonants = 0;
    for (const char *p = str; *p != '\0'; p++) {
        if (isalpha((unsigned char)*p)) {
            char ch = (char)tolower((unsigned char)*p);
            if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u')
                (*vowels)++;
            else
                (*consonants)++;
        }
    }
}

int main(void) {
    char str[200];
    printf("Enter a string: ");
    if (!fgets(str, sizeof(str), stdin)) return 1;

    /* Strip trailing newline via pointer */
    for (char *p = str; *p != '\0'; p++) {
        if (*p == '\n') { *p = '\0'; break; }
    }

    int v, c;
    countVowelsConsonants(str, &v, &c);
    reverseString(str);

    printf("Reversed   : %s\n", str);
    printf("Vowels     : %d\n", v);
    printf("Consonants : %d\n", c);
    return 0;
}`,
        output: String.raw`Enter a string: Hello Sem One
Reversed   : enO meS olleH
Vowels     : 5
Consonants : 6`,
      },
    ],
    viva: [
      { q: 'Why write `(*vowels)++` instead of `*vowels++`?', a: 'Postfix `++` has higher precedence than `*`! `*vowels++` increments the *pointer address*, NOT the integer it points to.' },
    ],
  },
  {
    id: 'LE-7',
    title: 'Recursion vs Iteration (Factorial & GCD)',
    mappedCO: 'CO2, CO3',
    lsos: [
      'LSO 7.1: Develop iterative and recursive functions.',
      'LSO 7.2: Evaluate time and space complexity of different methods.',
    ],
    aim: 'Compute (i) Factorial and (ii) GCD (Euclidean algorithm) using BOTH iterative and recursive functions, and compare time/space complexity.',
    quip: '“To understand recursion, first understand recursion.” — plus don’t forget the base case or enjoy a Stack Overflow!',
    principle:
      '**Complexity:** Factorial — Iterative $O(n)$ time, $O(1)$ space vs Recursive $O(n)$ time, **$O(n)$ stack space**. GCD (Euclid) — Iterative $O(\\log(\\min(a,b)))$ time, $O(1)$ space vs Recursive $O(\\log(\\min(a,b)))$ time, **$O(\\log)$ stack space**.',
    code: [
      {
        title: 'le07_recursion_vs_iter.c',
        language: 'c',
        code: String.raw`#include <stdio.h>

unsigned long long factIter(int n) {
    unsigned long long res = 1;
    for (int i = 2; i <= n; i++) res *= (unsigned long long)i;
    return res;
}

unsigned long long factRec(int n) {
    if (n <= 1) return 1;
    return (unsigned long long)n * factRec(n - 1);
}

int gcdIter(int a, int b) {
    while (b != 0) {
        int r = a % b;
        a = b;
        b = r;
    }
    return a;
}

int gcdRec(int a, int b) {
    return (b == 0) ? a : gcdRec(b, a % b);
}

int main(void) {
    int n, a, b;
    printf("Enter n for factorial (0-20): ");
    if (scanf("%d", &n) != 1 || n < 0 || n > 20) return 1;
    printf("Factorial (iterative): %llu\n", factIter(n));
    printf("Factorial (recursive): %llu\n", factRec(n));

    printf("\nEnter two positive ints for GCD: ");
    if (scanf("%d %d", &a, &b) != 2 || a <= 0 || b <= 0) return 1;
    printf("GCD (iterative): %d\n", gcdIter(a, b));
    printf("GCD (recursive): %d\n", gcdRec(a, b));
    return 0;
}`,
        output: String.raw`Enter n for factorial (0-20): 6
Factorial (iterative): 720
Factorial (recursive): 720

Enter two positive ints for GCD: 48 18
GCD (iterative): 6
GCD (recursive): 6`,
      },
    ],
    viva: [
      { q: 'Why does iterative factorial beat recursive for large $n$?', a: 'Zero function-call overhead and $O(1)$ space instead of $O(n)$ call-stack frames!' },
    ],
  },
  {
    id: 'LE-8',
    title: 'Parameter Passing: Call by Value vs Call by Reference',
    mappedCO: 'CO2, CO3',
    lsos: [
      'LSO 8.1: Use call-by-value and call-by-reference mechanisms.',
      'LSO 8.2: Implement swap operations using pointers.',
    ],
    aim: 'Swap two integers and update an array using Call by Value (copies — original unchanged) and Call by Reference (pointers — original updated).',
    quip: 'Call by Value hands your friend a *photocopy* of your notes; Call by Reference hands them your *actual notebook* with a red pen!',
    code: [
      {
        title: 'le08_param_passing.c',
        language: 'c',
        code: String.raw`#include <stdio.h>

void swapByValue(int x, int y) {
    int t = x; x = y; y = t;
    printf("  Inside swapByValue: x=%d, y=%d\n", x, y);
}

void swapByRef(int *x, int *y) {
    int t = *x; *x = *y; *y = t;
}

void updateElemByValue(int elem) {
    elem += 100; /* modifies only local copy */
    (void)elem;
}

/* Arrays decay to pointers in C -> effectively call by reference */
void doubleArrayByRef(int *arr, int n) {
    for (int i = 0; i < n; i++) arr[i] *= 2;
}

int main(void) {
    int a = 10, b = 25;
    printf("Initial: a=%d, b=%d\n", a, b);

    swapByValue(a, b);
    printf("After swapByValue: a=%d, b=%d (unchanged)\n", a, b);

    swapByRef(&a, &b);
    printf("After swapByRef  : a=%d, b=%d (swapped!)\n\n", a, b);

    int nums[4] = {2, 4, 6, 8};
    updateElemByValue(nums[0]);
    printf("After updateElemByValue(nums[0]): nums[0]=%d (unchanged)\n", nums[0]);

    doubleArrayByRef(nums, 4);
    printf("After doubleArrayByRef: ");
    for (int i = 0; i < 4; i++) printf("%d ", nums[i]);
    printf("\n");
    return 0;
}`,
        output: String.raw`Initial: a=10, b=25
  Inside swapByValue: x=25, y=10
After swapByValue: a=10, b=25 (unchanged)
After swapByRef  : a=25, b=10 (swapped!)

After updateElemByValue(nums[0]): nums[0]=2 (unchanged)
After doubleArrayByRef: 4 8 12 16`,
      },
    ],
    viva: [
      { q: 'Does C have true C++-style reference variables (`int &x`)?', a: 'Technically no — C simulates call by reference by passing **pointers** (addresses) by value!' },
    ],
  },
  {
    id: 'LE-9',
    title: 'Structures & Unions: Employee Payroll System',
    mappedCO: 'CO2, CO3',
    lsos: [
      'LSO 9.1: Construct data models using structures.',
      'LSO 9.2: Implement unions for mutually exclusive members.',
      'LSO 9.3: Analyze memory occupation using `sizeof`.',
    ],
    aim: 'Build an Employee Payroll System using `struct` (simultaneous fields) and `union` (mutually exclusive bonus/hourly rate), comparing `sizeof`.',
    quip: '`struct` gives every member its own hostel room; `union` forces all of them to share **one** bunk bed!',
    code: [
      {
        title: 'le09_payroll_struct_union.c',
        language: 'c',
        code: String.raw`#include <stdio.h>
#include <string.h>

/* Mutually exclusive extra pay info -> union saves memory */
union ExtraPay {
    double monthlyBonus;   /* for permanent staff (8 bytes) */
    double hourlyRate;     /* for contract staff (8 bytes)  */
    int stockOptions;      /* 4 bytes                       */
};

/* Simultaneous employee details -> struct */
struct Employee {
    int id;
    char name[40];
    double basicSalary;
    int isPermanent;       /* 1 = permanent, 0 = contract   */
    union ExtraPay extra;
};

int main(void) {
    struct Employee e1 = {101, "Ananya Verma", 45000.0, 1, .extra.monthlyBonus = 5000.0};
    struct Employee e2 = {102, "Rohan Das",    20000.0, 0, .extra.hourlyRate = 350.0};

    printf("ID: %d | %s | Gross: Rs %.2f\n",
           e1.id, e1.name, e1.basicSalary + e1.extra.monthlyBonus);
    printf("ID: %d | %s | Basic: Rs %.2f + Rs %.2f/hr\n\n",
           e2.id, e2.name, e2.basicSalary, e2.extra.hourlyRate);

    /* Compare struct vs union memory using sizeof */
    printf("sizeof(union ExtraPay)  = %zu bytes (max member only!)\n", sizeof(union ExtraPay));
    printf("Sum of ExtraPay fields  = %zu bytes\n",
           sizeof(double) + sizeof(double) + sizeof(int));
    printf("sizeof(struct Employee) = %zu bytes (sum + alignment padding)\n", sizeof(struct Employee));
    return 0;
}`,
        output: String.raw`ID: 101 | Ananya Verma | Gross: Rs 50000.00
ID: 102 | Rohan Das | Basic: Rs 20000.00 + Rs 350.00/hr

sizeof(union ExtraPay)  = 8 bytes (max member only!)
Sum of ExtraPay fields  = 20 bytes
sizeof(struct Employee) = 64 bytes (sum + alignment padding)`,
      },
    ],
    viva: [
      { q: 'Why is `sizeof(struct)` often slightly *larger* than the exact sum of its members?', a: '**Structure padding** — the compiler inserts tiny unused bytes so fields stay aligned to CPU word boundaries (4/8 bytes) for fast memory reads!' },
    ],
  },
  {
    id: 'LE-10',
    title: 'File Handling Operations (Student Records + Search)',
    mappedCO: 'CO3',
    lsos: [
      'LSO 10.1: Create structured records in external text files.',
      'LSO 10.2: Read stored data from files.',
      'LSO 10.3: Display stored data on the console.',
      'LSO 10.3 (duplicate label in PDF): Search specific file records based on keywords.',
    ],
    aim: 'Create a text file to (i) write student records, (ii) read & display all records, and (iii) search records matching a keyword (covers both LSO 10.3s in the PDF!).',
    quip: 'Always call `fclose(fp)` — otherwise your bytes sit in RAM waiting for a bus that never arrives.',
    code: [
      {
        title: 'le10_student_file.c',
        language: 'c',
        code: String.raw`#include <stdio.h>
#include <string.h>

int main(void) {
    const char *filename = "students.txt";
    int n;

    /* (i) Write student records */
    FILE *fp = fopen(filename, "w");
    if (!fp) { perror("fopen write"); return 1; }

    printf("How many students to write? ");
    if (scanf("%d", &n) != 1 || n < 1) { fclose(fp); return 1; }

    for (int i = 0; i < n; i++) {
        int roll;
        char name[50];
        float cgpa;
        printf("Student %d (roll name cgpa): ", i + 1);
        scanf("%d %49s %f", &roll, name, &cgpa);
        fprintf(fp, "%d %s %.2f\n", roll, name, cgpa);
    }
    fclose(fp);

    /* (ii) Read and display all records */
    fp = fopen(filename, "r");
    if (!fp) { perror("fopen read"); return 1; }
    printf("\n--- Stored Records ---\n");
    char line[128];
    while (fgets(line, sizeof(line), fp)) {
        printf("%s", line);
    }

    /* (iii) Keyword search */
    char key[50];
    printf("\nEnter keyword to search (name/roll): ");
    scanf("%49s", key);
    rewind(fp);

    int found = 0;
    printf("--- Matching Records ---\n");
    while (fgets(line, sizeof(line), fp)) {
        if (strstr(line, key) != NULL) {
            printf("%s", line);
            found = 1;
        }
    }
    if (!found) printf("No matching record found.\n");

    fclose(fp);
    return 0;
}`,
        output: String.raw`--- Stored Records ---
101 Priya 8.95
102 Kabir 7.80

Enter keyword to search (name/roll): Priya
--- Matching Records ---
101 Priya 8.95`,
      },
    ],
    viva: [
      { q: 'Difference between file modes `"w"` and `"a"`?', a: '`"w"` **wipes/truncates** an existing file (or creates it); `"a"` **appends** new writes safely at the end without erasing existing lines!' },
    ],
  },
]
