import type { LabExperiment } from '../types'

export const PPS_CPP_EXPERIMENTS: LabExperiment[] = [
  {
    id: 'LE-11',
    title: 'Classes, Objects & Encapsulation (Bank Account)',
    mappedCO: 'CO4',
    lsos: [
      'LSO 11.1: Construct a class encapsulating data using `private`.',
      'LSO 11.2: Implement `public` member functions for deposit, withdraw & display.',
      'LSO 11.3: Instantiate multiple objects with independent state.',
    ],
    aim: 'Design a `BankAccount` C++ class with `private` balance and `public` `deposit()`, `withdraw()`, and `display()` methods, testing multiple accounts.',
    quip: 'Encapsulation = nobody outside the class can write `acc.balance = 9999999;`!',
    code: [
      {
        title: 'le11_bank_account.cpp',
        language: 'cpp',
        code: String.raw`#include <iostream>
#include <string>
using namespace std;

class BankAccount {
private:
    int accNo;
    string holder;
    double balance;

public:
    BankAccount(int no, const string& name, double initBal)
        : accNo(no), holder(name), balance(initBal >= 0 ? initBal : 0) {}

    void deposit(double amt) {
        if (amt <= 0) { cout << "Invalid deposit!\n"; return; }
        balance += amt;
        cout << holder << " deposited Rs " << amt << "\n";
    }

    void withdraw(double amt) {
        if (amt <= 0 || amt > balance) {
            cout << holder << ": insufficient balance / invalid amount!\n";
            return;
        }
        balance -= amt;
        cout << holder << " withdrew Rs " << amt << "\n";
    }

    void display() const {
        cout << "[" << accNo << "] " << holder << " -> Balance: Rs " << balance << "\n";
    }
};

int main() {
    BankAccount a1(1001, "Meera", 5000);
    BankAccount a2(1002, "Arjun", 1200);

    a1.deposit(1500);
    a1.withdraw(2000);
    a2.withdraw(5000); // rejected!

    cout << "\n--- Final Independent States ---\n";
    a1.display();
    a2.display();
    return 0;
}`,
        output: String.raw`Meera deposited Rs 1500
Meera withdrew Rs 2000
Arjun: insufficient balance / invalid amount!

--- Final Independent States ---
[1001] Meera -> Balance: Rs 4500
[1002] Arjun -> Balance: Rs 1200`,
      },
    ],
    viva: [
      { q: 'Default access specifier of a C++ `class` vs `struct`?', a: '`class` defaults to **`private`**; `struct` defaults to **`public`**!' },
    ],
  },
  {
    id: 'LE-12',
    title: 'Constructors & Dynamic Memory (`MyString` Class)',
    mappedCO: 'CO4',
    lsos: [
      'LSO 12.1: Use Default, Parameterized, and Copy constructors.',
      'LSO 12.2: Apply dynamic memory allocation (`new[]`) inside constructors.',
      'LSO 12.3: Apply destructors (`delete[]`) to free memory automatically.',
    ],
    aim: 'Implement a custom `MyString` class using Default, Parameterized, and Deep-Copy constructors plus a Destructor managing heap memory.',
    quip: 'Skip a deep copy constructor and two objects point to the *same* `char*` — when both destructors fire, BOOM: double-free crash!',
    code: [
      {
        title: 'le12_string_class.cpp',
        language: 'cpp',
        code: String.raw`#include <iostream>
#include <cstring>
using namespace std;

class MyString {
    char* data;
    size_t len;

public:
    // 1. Default constructor
    MyString() : data(new char[1]{'\0'}), len(0) {
        cout << "[Default ctor]\n";
    }

    // 2. Parameterized constructor
    MyString(const char* s) : len(strlen(s)) {
        data = new char[len + 1];
        strcpy(data, s);
        cout << "[Param ctor] \"" << data << "\"\n";
    }

    // 3. Deep Copy constructor
    MyString(const MyString& other) : len(other.len) {
        data = new char[len + 1];
        strcpy(data, other.data);
        cout << "[Copy ctor]  \"" << data << "\"\n";
    }

    // Destructor (RAII cleanup)
    ~MyString() {
        cout << "[Destructor] freeing \"" << data << "\"\n";
        delete[] data;
    }

    void setChar(size_t i, char c) { if (i < len) data[i] = c; }
    void print() const { cout << "\"" << data << "\" (len=" << len << ")\n"; }
};

int main() {
    MyString s1;
    MyString s2("C++ Zine");
    MyString s3 = s2;       // invokes deep copy constructor
    s3.setChar(0, 'Z');     // mutating s3 does NOT alter s2!

    cout << "s1: "; s1.print();
    cout << "s2: "; s2.print();
    cout << "s3: "; s3.print();
    return 0;
}`,
        output: String.raw`[Default ctor]
[Param ctor] "C++ Zine"
[Copy ctor]  "C++ Zine"
s1: "" (len=0)
s2: "C++ Zine" (len=8)
s3: "Z++ Zine" (len=8)
[Destructor] freeing "Z++ Zine"
[Destructor] freeing "C++ Zine"
[Destructor] freeing ""`,
      },
    ],
    viva: [
      { q: 'Why does the copy constructor take `const MyString&` (by reference) instead of by value?', a: 'Passing by value would call the copy constructor again to make the parameter copy — infinite recursion (compile error)!' },
    ],
  },
  {
    id: 'LE-13',
    title: 'Static Members & Friend Functions',
    mappedCO: 'CO4',
    lsos: [
      'LSO 13.1: Implement static data members for shared state.',
      'LSO 13.2: Use static member functions independently of objects.',
      'LSO 13.3: Create friend functions accessing private members.',
    ],
    aim: 'Use a `static` counter + `static` getter to track live/created objects, and a `friend` function to compare private data of two separate classes.',
    quip: '`friend` is your one trusted roommate who knows your Wi-Fi password — and remember, friendship in C++ is NOT mutual or inherited!',
    code: [
      {
        title: 'le13_static_friend.cpp',
        language: 'cpp',
        code: String.raw`#include <iostream>
using namespace std;

class BoxB; // forward declaration

class BoxA {
    int score;
    static int createdCount;
public:
    BoxA(int s) : score(s) { createdCount++; }
    static int getCount() { return createdCount; }
    friend void compareScores(const BoxA& a, const BoxB& b);
};
int BoxA::createdCount = 0;

class BoxB {
    int score;
public:
    BoxB(int s) : score(s) {}
    friend void compareScores(const BoxA& a, const BoxB& b);
};

void compareScores(const BoxA& a, const BoxB& b) {
    if (a.score > b.score)
        cout << "BoxA wins (" << a.score << " > " << b.score << ")\n";
    else if (b.score > a.score)
        cout << "BoxB wins (" << b.score << " > " << a.score << ")\n";
    else
        cout << "Tie at " << a.score << "!\n";
}

int main() {
    cout << "BoxA created so far: " << BoxA::getCount() << "\n";
    BoxA a1(78), a2(92);
    BoxB b1(85);
    cout << "BoxA created now   : " << BoxA::getCount() << "\n";
    compareScores(a1, b1);
    compareScores(a2, b1);
    return 0;
}`,
        output: String.raw`BoxA created so far: 0
BoxA created now   : 2
BoxB wins (85 > 78)
BoxA wins (92 > 85)`,
      },
    ],
    viva: [
      { q: 'Can a `static` member function access non-static data members directly?', a: '**No!** It has no `this` pointer because it belongs to the class as a whole, not a specific object.' },
    ],
  },
  {
    id: 'LE-14',
    title: 'All 5 Types of Inheritance (Arithmetic Ops)',
    mappedCO: 'CO5',
    lsos: ['LSO 14.1: Implement Single, Multiple, Multilevel, Hierarchical & Hybrid/Virtual inheritance.'],
    aim: 'Demonstrate all 5 inheritance forms performing arithmetic operations — including `virtual` base inheritance to solve the **Diamond Problem**!',
    quip: 'Without `virtual`, `HybridCalc` would inherit TWO copies of `Base::x` and shout “request for member `x` is ambiguous!”',
    code: [
      {
        title: 'le14_inheritances.cpp',
        language: 'cpp',
        code: String.raw`#include <iostream>
using namespace std;

// Base class (used virtually for hybrid diamond)
struct Base {
    int a = 12, b = 4;
};

// (i) Single Inheritance
struct Adder : virtual public Base {
    int add() const { return a + b; }
};

// (iii) Multilevel Inheritance: Base -> Adder -> DoubleAdder
struct DoubleAdder : public Adder {
    int doubleAdd() const { return 2 * add(); }
};

// (iv) Hierarchical Inheritance: Base -> Adder AND Base -> Subtractor
struct Subtractor : virtual public Base {
    int sub() const { return a - b; }
};

// (ii) Multiple Inheritance: independent Mixin + Subtractor
struct Multiplier {
    int mul(int x, int y) const { return x * y; }
};
struct MultiCalc : public Multiplier {
    int divInt(int x, int y) const { return x / y; }
};

// (v) Hybrid / Virtual Inheritance (Diamond: Base -> Adder, Subtractor -> HybridCalc)
struct HybridCalc : public Adder, public Subtractor, public Multiplier {
    void report() const {
        cout << "Hybrid (" << a << ", " << b << "): "
             << "a+b=" << add() << ", a-b=" << sub()
             << ", a*b=" << mul(a, b) << "\n";
    }
};

int main() {
    Adder s;       cout << "Single       : 12+4 = " << s.add() << "\n";
    MultiCalc mc;  cout << "Multiple     : 12*4 = " << mc.mul(12, 4) << ", 12/4 = " << mc.divInt(12, 4) << "\n";
    DoubleAdder d; cout << "Multilevel   : 2*(12+4) = " << d.doubleAdd() << "\n";
    Subtractor h;  cout << "Hierarchical : 12-4 = " << h.sub() << "\n";
    HybridCalc hy; hy.report();
    return 0;
}`,
        output: String.raw`Single       : 12+4 = 16
Multiple     : 12*4 = 48, 12/4 = 3
Multilevel   : 2*(12+4) = 32
Hierarchical : 12-4 = 8
Hybrid (12, 4): a+b=16, a-b=8, a*b=48`,
      },
    ],
    viva: [
      { q: 'What is the Diamond Problem and how does C++ fix it?', a: 'When `D` inherits from `B` and `C` which both inherit from `A`, `D` gets two duplicate copies of `A`. Making `B` and `C` inherit `virtual public A` forces `D` to share **one** single `A` sub-object!' },
    ],
  },
  {
    id: 'LE-15',
    title: 'Polymorphism, Abstract Classes & Overloading',
    mappedCO: 'CO5',
    lsos: [
      'LSO 15.1: Design an abstract class with a pure virtual function.',
      'LSO 15.2: Apply function overloading for area calculation.',
      'LSO 15.3: Apply operator overloading (`+`) on `Complex` numbers.',
    ],
    aim: 'Demonstrate (i) abstract class `Shape` with `virtual void draw() const = 0;`, (ii) overloaded `area()` functions, and (iii) `operator+` for `Complex`.',
    quip: 'One clean file showcasing BOTH compile-time polymorphism (overloading) AND runtime polymorphism (virtual dispatch)!',
    code: [
      {
        title: 'le15_polymorphism.cpp',
        language: 'cpp',
        code: String.raw`#include <iostream>
using namespace std;

// (i) Abstract Class & Runtime Polymorphism
class Shape {
public:
    virtual void draw() const = 0; // pure virtual -> abstract!
    virtual ~Shape() = default;
};

class Circle : public Shape {
public:
    void draw() const override { cout << "Drawing Circle (O)\n"; }
};

class Rectangle : public Shape {
public:
    void draw() const override { cout << "Drawing Rectangle ([])\n"; }
};

// (ii) Function Overloading (compile-time polymorphism)
double area(double r) { return 3.14159 * r * r; }          // circle
double area(double l, double w) { return l * w; }          // rectangle
double area(double b, double h, int) { return 0.5 * b * h; } // triangle

// (iii) Operator Overloading on Complex
class Complex {
    double re, im;
public:
    Complex(double r = 0, double i = 0) : re(r), im(i) {}
    Complex operator+(const Complex& o) const {
        return Complex(re + o.re, im + o.im);
    }
    void show() const { cout << re << " + " << im << "i\n"; }
};

int main() {
    Circle c; Rectangle r;
    Shape* shapes[2] = {&c, &r};
    for (Shape* s : shapes) s->draw();

    cout << "\nCircle area(5)     = " << area(5.0) << "\n";
    cout << "Rect area(4, 6)    = " << area(4.0, 6.0) << "\n";
    cout << "Tri area(4, 6, 1)  = " << area(4.0, 6.0, 1) << "\n\n";

    Complex z1(3, 4), z2(1.5, 2.5);
    Complex z3 = z1 + z2;
    cout << "Complex sum = "; z3.show();
    return 0;
}`,
        output: String.raw`Drawing Circle (O)
Drawing Rectangle ([])

Circle area(5)     = 78.5397
Rect area(4, 6)    = 24
Tri area(4, 6, 1)  = 12

Complex sum = 4.5 + 6.5i`,
      },
    ],
    viva: [
      { q: 'Can you instantiate an object of an abstract class `Shape s;`?', a: '**No!** Compile error — you can only create pointers/references (`Shape*`) to concrete subclasses.' },
    ],
  },
  {
    id: 'LE-16',
    title: 'Exception Handling (`try`, `catch`, `throw`)',
    mappedCO: 'CO5',
    lsos: [
      'LSO 16.1: Implement `try-catch` blocks for runtime errors.',
      'LSO 16.2: Use `throw` to signal error conditions.',
      'LSO 16.3: Prevent invalid data entry gracefully.',
    ],
    aim: 'Handle **Division by Zero** and **Negative Stock Input** cleanly using `try`, `throw`, and `catch` blocks.',
    quip: 'Instead of crashing straight to the desktop with `SIGFPE`, catch the grenade politely and print a helpful error!',
    code: [
      {
        title: 'le16_exceptions.cpp',
        language: 'cpp',
        code: String.raw`#include <iostream>
#include <stdexcept>
using namespace std;

double safeDivide(double a, double b) {
    if (b == 0.0) throw runtime_error("Division by Zero!");
    return a / b;
}

void updateStock(int qty) {
    if (qty < 0) throw invalid_argument("Negative Stock Input!");
    cout << "Stock updated successfully to " << qty << " units.\n";
}

int main() {
    // 1. Division by Zero test
    try {
        cout << "10 / 2 = " << safeDivide(10, 2) << "\n";
        cout << "10 / 0 = " << safeDivide(10, 0) << "\n";
    } catch (const runtime_error& e) {
        cout << "[Caught Error] " << e.what() << "\n";
    }

    // 2. Negative Stock Input test
    try {
        updateStock(25);
        updateStock(-7);
    } catch (const invalid_argument& e) {
        cout << "[Caught Error] " << e.what() << "\n";
    }

    cout << "Program finished safely without crashing!\n";
    return 0;
}`,
        output: String.raw`10 / 2 = 5
10 / 0 = [Caught Error] Division by Zero!
Stock updated successfully to 25 units.
[Caught Error] Negative Stock Input!
Program finished safely without crashing!`,
      },
    ],
    viva: [
      { q: 'What does `catch (...)` do?', a: 'It is a **catch-all** handler that catches any exception type not matched by earlier `catch` blocks (always put it *last*!).' },
    ],
  },
  {
    id: 'LE-17',
    title: 'Function & Class Templates (`myMax` & `MyPair`)',
    mappedCO: 'CO5',
    lsos: ['LSO 17.1: Write function templates and class templates for generic algorithms.'],
    aim: 'Implement a generic function template `myMax<T>` and a generic class template `MyPair<T1, T2>` holding any two types.',
    quip: 'Write the logic **once**, reuse it for `int`, `double`, `string`, and even custom classes — that’s how the entire C++ STL works!',
    code: [
      {
        title: 'le17_templates.cpp',
        language: 'cpp',
        code: String.raw`#include <iostream>
#include <string>
using namespace std;

// Function template
template <typename T>
T myMax(const T& a, const T& b) {
    return (a > b) ? a : b;
}

// Class template (like std::pair)
template <typename T1, typename T2>
class MyPair {
public:
    T1 first;
    T2 second;

    MyPair(const T1& f, const T2& s) : first(f), second(s) {}
    void display() const {
        cout << "(" << first << ", " << second << ")\n";
    }
};

int main() {
    cout << "max(14, 29)          = " << myMax(14, 29) << "\n";
    cout << "max(3.14, 2.71)      = " << myMax(3.14, 2.71) << "\n";
    cout << "max(\"chai\", \"samosa\") = " << myMax(string("chai"), string("samosa")) << "\n\n";

    MyPair<int, string> student(101, "Kavya");
    MyPair<string, double> constant("Pi", 3.14159);
    student.display();
    constant.display();
    return 0;
}`,
        output: String.raw`max(14, 29)          = 29
max(3.14, 2.71)      = 3.14
max("chai", "samosa") = samosa

(101, Kavya)
(Pi, 3.14159)`,
      },
    ],
    viva: [
      { q: 'Are C++ templates resolved at compile time or runtime?', a: '**Compile time!** The compiler generates a specialized version for each concrete type you actually use (zero runtime overhead!).' },
    ],
  },
]
