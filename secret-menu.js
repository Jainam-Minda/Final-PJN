(function () {
  function setup() {
    if (document.getElementById("sc-btn") || !document.body) return;
    const data = {
  "1. Basics, Strings & Collections": [
    {
      "id": "Exp01_01",
      "title": "Variables Expressions Math",
      "code": "# Experiment 1: Variables, expressions, quotes and basic math\nname = \"Aarav\"\nage = 19\na = 20\nb = 6\n\nprint(\"Name:\", name)\nprint(\"Age:\", age)\nprint(\"Addition:\", a + b)\nprint(\"Subtraction:\", a - b)\nprint(\"Multiplication:\", a * b)\nprint(\"Division:\", a / b)\nprint(\"Floor division:\", a // b)\nprint(\"Modulus:\", a % b)\nprint(\"Exponent:\", a ** b)\nprint(\"Single quotes:\", 'Python')\nprint(\"Double quotes:\", \"Programming\")\nprint(\"Triple quotes:\", \"\"\"This is a\nmulti-line string.\"\"\")"
    },
    {
      "id": "Exp01_02",
      "title": "Decision Making Grade Calculator",
      "code": "# Experiment 1: if, elif, else and nested decision-making\nmarks = float(input(\"Enter marks out of 100: \"))\n\nif marks < 0 or marks > 100:\n    print(\"Invalid marks\")\nelif marks >= 90:\n    print(\"Grade: A\")\nelif marks >= 80:\n    print(\"Grade: B\")\nelif marks >= 70:\n    print(\"Grade: C\")\nelif marks >= 60:\n    print(\"Grade: D\")\nelif marks >= 40:\n    print(\"Grade: Pass\")\nelse:\n    print(\"Fail\")\n\n# Independent decision-making example\nnumber = int(input(\"Enter a number: \"))\nif number > 0:\n    print(\"Positive\")\nelif number < 0:\n    print(\"Negative\")\nelse:\n    print(\"Zero\")\n\nprint(\"Even\" if number % 2 == 0 else \"Odd\")"
    },
    {
      "id": "Exp01_03",
      "title": "Menu Calculator",
      "code": "# Experiment 1: Menu-driven calculator using if-elif\na = float(input(\"Enter first number: \"))\nb = float(input(\"Enter second number: \"))\n\nprint(\"1. Add  2. Subtract  3. Multiply  4. Divide\")\nchoice = int(input(\"Enter choice: \"))\n\nif choice == 1:\n    print(\"Result:\", a + b)\nelif choice == 2:\n    print(\"Result:\", a - b)\nelif choice == 3:\n    print(\"Result:\", a * b)\nelif choice == 4:\n    if b != 0:\n        print(\"Result:\", a / b)\n    else:\n        print(\"Cannot divide by zero\")\nelse:\n    print(\"Invalid choice\")"
    },
    {
      "id": "Exp01_04",
      "title": "Loops Factorial And Table",
      "code": "# Common variation: loops, factorial and multiplication table\nn = int(input(\"Enter a number: \"))\n\nfactorial = 1\nfor i in range(1, n + 1):\n    factorial *= i\nprint(\"Factorial:\", factorial)\n\nprint(\"Multiplication table:\")\nfor i in range(1, 11):\n    print(n, \"x\", i, \"=\", n * i)"
    },
    {
      "id": "Exp02_01",
      "title": "String Operations Methods",
      "code": "# Experiment 2: String operations and 12+ string methods\ns = input(\"Enter a string: \")\nprint(\"Original:\", s)\nprint(\"Length:\", len(s))\nprint(\"First character:\", s[0] if s else \"Empty string\")\nprint(\"Upper:\", s.upper())\nprint(\"Lower:\", s.lower())\nprint(\"Title:\", s.title())\nprint(\"Capitalize:\", s.capitalize())\nprint(\"Swap case:\", s.swapcase())\nprint(\"Strip:\", s.strip())\nprint(\"Replace:\", s.replace(\"a\", \"@\"))\nprint(\"Count of a:\", s.count(\"a\"))\nprint(\"Find a:\", s.find(\"a\"))\nprint(\"Starts with A:\", s.startswith(\"A\"))\nprint(\"Ends with a:\", s.endswith(\"a\"))\nprint(\"Split:\", s.split())\nprint(\"Join:\", \"-\".join(s.split()))\nprint(\"Is alphabetic:\", s.isalpha())\nprint(\"Is digit:\", s.isdigit())\nprint(\"Is alphanumeric:\", s.isalnum())"
    },
    {
      "id": "Exp02_02",
      "title": "Palindrome String",
      "code": "# Common variation: check whether a string is a palindrome\ntext = input(\"Enter a string: \")\ncleaned = text.replace(\" \", \"\").lower()\n\nif cleaned == cleaned[::-1]:\n    print(\"Palindrome\")\nelse:\n    print(\"Not a palindrome\")"
    },
    {
      "id": "Exp02_03",
      "title": "Vowel Consonant Frequency",
      "code": "# Common variation: count vowels, consonants, digits and spaces\ntext = input(\"Enter a string: \")\nvowels = 0\nconsonants = 0\ndigits = 0\nspaces = 0\n\nfor ch in text.lower():\n    if ch in \"aeiou\":\n        vowels += 1\n    elif ch.isalpha():\n        consonants += 1\n    elif ch.isdigit():\n        digits += 1\n    elif ch.isspace():\n        spaces += 1\n\nprint(\"Vowels:\", vowels)\nprint(\"Consonants:\", consonants)\nprint(\"Digits:\", digits)\nprint(\"Spaces:\", spaces)"
    },
    {
      "id": "Exp02_04",
      "title": "Character Frequency",
      "code": "# Common variation: frequency of each character\ntext = input(\"Enter a string: \")\nfrequency = {}\n\nfor ch in text:\n    frequency[ch] = frequency.get(ch, 0) + 1\n\nfor ch, count in frequency.items():\n    print(repr(ch), \":\", count)"
    },
    {
      "id": "Exp03_01",
      "title": "List Operations",
      "code": "# Experiment 3: List operations and methods\nnumbers = [10, 20, 30, 40]\nprint(\"Original:\", numbers)\nnumbers.append(50)\nnumbers.extend([60, 70])\nnumbers.insert(1, 15)\nprint(\"After append, extend, insert:\", numbers)\nnumbers.remove(30)\nremoved = numbers.pop()\nprint(\"After remove and pop:\", numbers)\nnumbers.sort()\nprint(\"Sorted:\", numbers)\nnumbers.reverse()\nprint(\"Reversed:\", numbers)\nprint(\"Index of 20:\", numbers.index(20))\nprint(\"Count of 20:\", numbers.count(20))\nprint(\"Length:\", len(numbers))\nprint(\"Slicing:\", numbers[1:4])"
    },
    {
      "id": "Exp03_02",
      "title": "Tuple Operations",
      "code": "# Experiment 3: Tuple creation and operations\nt = (10, 20, 30, 20, 40)\nprint(\"Tuple:\", t)\nprint(\"First element:\", t[0])\nprint(\"Slice:\", t[1:4])\nprint(\"Length:\", len(t))\nprint(\"Count of 20:\", t.count(20))\nprint(\"Index of 30:\", t.index(30))\nprint(\"Membership:\", 20 in t)\nprint(\"Concatenation:\", t + (50, 60))\nprint(\"Repetition:\", t * 2)\na, b, c = (1, 2, 3)\nprint(\"Unpacked:\", a, b, c)"
    },
    {
      "id": "Exp03_03",
      "title": "Dictionary Operations",
      "code": "# Experiment 3: Dictionary operations and methods\nstudent = {\"name\": \"Aarav\", \"roll\": 12, \"marks\": 85}\nprint(\"Original:\", student)\nprint(\"Name:\", student[\"name\"])\nstudent[\"city\"] = \"Mumbai\"\nstudent.update({\"marks\": 90, \"grade\": \"A\"})\nprint(\"After insert/update:\", student)\nprint(\"Keys:\", student.keys())\nprint(\"Values:\", student.values())\nprint(\"Items:\", student.items())\nprint(\"Get:\", student.get(\"roll\"))\nstudent.pop(\"city\")\nprint(\"After pop:\", student)\nfor key, value in student.items():\n    print(key, \":\", value)"
    },
    {
      "id": "Exp03_04",
      "title": "Sets Operations",
      "code": "# Syllabus variation: Set operations\na = {1, 2, 3, 4}\nb = {3, 4, 5, 6}\nprint(\"Set A:\", a)\nprint(\"Set B:\", b)\nprint(\"Union:\", a.union(b))\nprint(\"Intersection:\", a.intersection(b))\nprint(\"Difference A-B:\", a.difference(b))\nprint(\"Symmetric difference:\", a.symmetric_difference(b))\na.add(7)\na.discard(2)\nprint(\"After add and discard:\", a)\nprint(\"Is 3 present?\", 3 in a)"
    },
    {
      "id": "Exp03_05",
      "title": "Student Marks Dictionary",
      "code": "# Common variation: store and calculate student marks using dictionary\nstudents = {\n    \"Aarav\": [80, 75, 90],\n    \"Diya\": [88, 92, 85],\n    \"Kabir\": [70, 78, 72]\n}\n\nfor name, marks in students.items():\n    total = sum(marks)\n    average = total / len(marks)\n    print(name, \"Total:\", total, \"Average:\", average)"
    }
  ],
  "2. Arrays, Functions & Lambda": [
    {
      "id": "Exp04_01",
      "title": "Array 1D Operations",
      "code": "# Experiment 4: 1D array using array module\nfrom array import array\n\narr = array('i', [10, 20, 30, 40, 50])\nprint(\"Original array:\", arr.tolist())\narr.append(60)\narr.insert(1, 15)\nprint(\"After append and insert:\", arr.tolist())\narr.remove(30)\nprint(\"After remove:\", arr.tolist())\nprint(\"Element at index 2:\", arr[2])\nprint(\"Length:\", len(arr))\nprint(\"Maximum:\", max(arr))\nprint(\"Minimum:\", min(arr))\nprint(\"Sum:\", sum(arr))"
    },
    {
      "id": "Exp04_02",
      "title": "Two Dimensional Array",
      "code": "# Experiment 4: 2D array using nested lists\nmatrix = [\n    [1, 2, 3],\n    [4, 5, 6],\n    [7, 8, 9]\n]\n\nprint(\"Matrix:\")\nfor row in matrix:\n    print(row)\n\nprint(\"Element at row 2, column 3:\", matrix[1][2])\nprint(\"Row sums:\")\nfor row in matrix:\n    print(sum(row))\n\ntranspose = [[matrix[r][c] for r in range(3)] for c in range(3)]\nprint(\"Transpose:\")\nfor row in transpose:\n    print(row)"
    },
    {
      "id": "Exp04_03",
      "title": "Matrix Addition Multiplication",
      "code": "# Common variation: add two 2x2 matrices\nA = [[1, 2], [3, 4]]\nB = [[5, 6], [7, 8]]\n\naddition = [[A[i][j] + B[i][j] for j in range(2)] for i in range(2)]\nprint(\"Addition:\")\nfor row in addition:\n    print(row)\n\nmultiplication = [[0, 0], [0, 0]]\nfor i in range(2):\n    for j in range(2):\n        for k in range(2):\n            multiplication[i][j] += A[i][k] * B[k][j]\n\nprint(\"Multiplication:\")\nfor row in multiplication:\n    print(row)"
    },
    {
      "id": "Exp04_04",
      "title": "User Defined Function",
      "code": "# Experiment 4: Function with parameters and return value\ndef calculate_area(length, breadth):\n    return length * breadth\n\nl = float(input(\"Enter length: \"))\nb = float(input(\"Enter breadth: \"))\nprint(\"Area:\", calculate_area(l, b))"
    },
    {
      "id": "Exp04_05",
      "title": "Recursion Factorial Fibonacci",
      "code": "# Experiment 4: Recursion \u2014 factorial and Fibonacci\ndef factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\ndef fibonacci(n):\n    if n <= 0:\n        return 0\n    if n == 1:\n        return 1\n    return fibonacci(n - 1) + fibonacci(n - 2)\n\nnumber = int(input(\"Enter a non-negative number: \"))\nprint(\"Factorial:\", factorial(number))\nprint(\"Fibonacci sequence:\")\nfor i in range(number):\n    print(fibonacci(i), end=\" \")\nprint()"
    },
    {
      "id": "Exp04_06",
      "title": "Function Arguments Scope",
      "code": "# Syllabus variation: default, keyword, arbitrary arguments and scope\ncollege = \"DJSCE\"  # global variable\n\ndef display(name, course=\"Python\"):\n    print(name, course, college)\n\ndef total(*numbers):\n    return sum(numbers)\n\ndef show_details(**details):\n    for key, value in details.items():\n        print(key, value)\n\ndisplay(\"Aarav\")\ndisplay(course=\"Java\", name=\"Diya\")\nprint(\"Total:\", total(10, 20, 30, 40))\nshow_details(name=\"Kabir\", roll=15, division=\"A\")"
    },
    {
      "id": "Exp05_01",
      "title": "Lambda Map Filter Reduce",
      "code": "# Experiment 5: lambda, map, filter and reduce\nfrom functools import reduce\n\nnumbers = [1, 2, 3, 4, 5, 6]\n\nsquare = lambda x: x * x\nprint(\"Square of 5:\", square(5))\n\nsquares = list(map(lambda x: x * x, numbers))\nprint(\"Squares:\", squares)\n\neven = list(filter(lambda x: x % 2 == 0, numbers))\nprint(\"Even numbers:\", even)\n\nproduct = reduce(lambda x, y: x * y, numbers)\nprint(\"Product:\", product)"
    },
    {
      "id": "Exp05_02",
      "title": "Map Two Lists And Reduce",
      "code": "# Variation: map on two lists and reduce to find maximum\nfrom functools import reduce\n\nnames = [\"Aarav\", \"Diya\", \"Kabir\"]\nmarks = [85, 92, 78]\nresult = list(map(lambda name, mark: name + \" scored \" + str(mark), names, marks))\nprint(result)\n\nnumbers = [12, 45, 23, 67, 34]\nlargest = reduce(lambda x, y: x if x > y else y, numbers)\nprint(\"Largest:\", largest)"
    },
    {
      "id": "Exp05_03",
      "title": "Comprehensions And Sorted Lambda",
      "code": "# Related variation: list comprehension and sorting with lambda\nstudents = [(\"Aarav\", 85), (\"Diya\", 92), (\"Kabir\", 78)]\nsorted_students = sorted(students, key=lambda item: item[1], reverse=True)\nprint(\"Sorted by marks:\", sorted_students)\n\nnumbers = [1, 2, 3, 4, 5, 6]\ncubes_of_odd = [x ** 3 for x in numbers if x % 2 != 0]\nprint(\"Cubes of odd numbers:\", cubes_of_odd)"
    },
    {
      "id": "Extra_01",
      "title": "Modules Custom Module Example",
      "code": "# Syllabus variation: create and import a custom module\n# In Jupyter, create a file named mymodule.py in the same working directory first:\n# def add(a, b):\n#     return a + b\n#\n# Then run this program in another cell:\nimport mymodule\n\nprint(\"Addition:\", mymodule.add(10, 20))"
    },
    {
      "id": "Extra_02",
      "title": "Iterators Generators",
      "code": "# Syllabus variation: iterator and generator\nnumbers = [10, 20, 30]\niterator = iter(numbers)\nprint(next(iterator))\nprint(next(iterator))\nprint(next(iterator))\n\ndef squares(limit):\n    for number in range(1, limit + 1):\n        yield number * number\n\nfor value in squares(5):\n    print(value)"
    },
    {
      "id": "Extra_03",
      "title": "Function Decorator",
      "code": "# Syllabus variation: function decorator\ndef logger(function):\n    def wrapper():\n        print(\"Function started\")\n        function()\n        print(\"Function ended\")\n    return wrapper\n\n@logger\ndef greet():\n    print(\"Hello from decorated function\")\n\ngreet()"
    }
  ],
  "3. OOP, Files & Exceptions": [
    {
      "id": "Exp06_01",
      "title": "Class Object Constructor",
      "code": "# Experiment 6: Class, objects, __init__, self and instance variables\nclass Student:\n    college = \"DJSCE\"  # class variable\n\n    def __init__(self, name, roll, marks):\n        self.name = name       # instance variables\n        self.roll = roll\n        self.marks = marks\n\n    def display(self):\n        print(\"Name:\", self.name)\n        print(\"Roll:\", self.roll)\n        print(\"Marks:\", self.marks)\n        print(\"College:\", Student.college)\n\ns1 = Student(\"Aarav\", 10, 88)\ns2 = Student(\"Diya\", 11, 93)\ns1.display()\ns2.display()"
    },
    {
      "id": "Exp06_02",
      "title": "Class Static Private Methods",
      "code": "# Syllabus variation: class method, static method and name-mangled private attribute\nclass Employee:\n    company = \"ABC Ltd\"\n\n    def __init__(self, name, salary):\n        self.name = name\n        self.__salary = salary  # name-mangled attribute\n\n    def show(self):\n        print(self.name, self.__salary)\n\n    @classmethod\n    def change_company(cls, new_name):\n        cls.company = new_name\n\n    @staticmethod\n    def is_workday(day):\n        return day.lower() not in [\"saturday\", \"sunday\"]\n\ne = Employee(\"Riya\", 45000)\ne.show()\nEmployee.change_company(\"XYZ Ltd\")\nprint(\"Company:\", Employee.company)\nprint(\"Is Monday a workday?\", Employee.is_workday(\"Monday\"))"
    },
    {
      "id": "Exp06_03",
      "title": "Encapsulation Getter Setter",
      "code": "# Variation: encapsulation with getter and setter\nclass BankAccount:\n    def __init__(self, owner, balance):\n        self.owner = owner\n        self.__balance = balance\n\n    def deposit(self, amount):\n        if amount > 0:\n            self.__balance += amount\n\n    def withdraw(self, amount):\n        if 0 < amount <= self.__balance:\n            self.__balance -= amount\n        else:\n            print(\"Invalid amount or insufficient balance\")\n\n    def get_balance(self):\n        return self.__balance\n\naccount = BankAccount(\"Aarav\", 5000)\naccount.deposit(1500)\naccount.withdraw(1000)\nprint(\"Balance:\", account.get_balance())"
    },
    {
      "id": "Exp07_01",
      "title": "Single Inheritance",
      "code": "# Experiment 7: Single inheritance\nclass Person:\n    def __init__(self, name):\n        self.name = name\n\n    def show_name(self):\n        print(\"Name:\", self.name)\n\nclass Student(Person):\n    def __init__(self, name, roll):\n        super().__init__(name)\n        self.roll = roll\n\n    def display(self):\n        self.show_name()\n        print(\"Roll:\", self.roll)\n\ns = Student(\"Aarav\", 12)\ns.display()"
    },
    {
      "id": "Exp07_02",
      "title": "Multiple Inheritance",
      "code": "# Experiment 7: Multiple inheritance\nclass Father:\n    def skills_father(self):\n        print(\"Father: Gardening\")\n\nclass Mother:\n    def skills_mother(self):\n        print(\"Mother: Cooking\")\n\nclass Child(Father, Mother):\n    def skills_child(self):\n        print(\"Child: Programming\")\n\nc = Child()\nc.skills_father()\nc.skills_mother()\nc.skills_child()"
    },
    {
      "id": "Exp07_03",
      "title": "Multilevel Inheritance",
      "code": "# Experiment 7: Multilevel inheritance\nclass Grandparent:\n    def house(self):\n        print(\"Grandparent owns a house\")\n\nclass Parent(Grandparent):\n    def car(self):\n        print(\"Parent owns a car\")\n\nclass Child(Parent):\n    def bike(self):\n        print(\"Child owns a bike\")\n\nobj = Child()\nobj.house()\nobj.car()\nobj.bike()"
    },
    {
      "id": "Exp07_04",
      "title": "Hierarchical Inheritance",
      "code": "# Experiment 7: Hierarchical inheritance\nclass Animal:\n    def eat(self):\n        print(\"Animal eats food\")\n\nclass Dog(Animal):\n    def bark(self):\n        print(\"Dog barks\")\n\nclass Cat(Animal):\n    def meow(self):\n        print(\"Cat meows\")\n\nd = Dog()\nc = Cat()\nd.eat()\nd.bark()\nc.eat()\nc.meow()"
    },
    {
      "id": "Exp07_05",
      "title": "Polymorphism Overriding Overloading",
      "code": "# Experiment 7: Polymorphism and method overriding\nclass Shape:\n    def area(self):\n        return 0\n\nclass Rectangle(Shape):\n    def __init__(self, length, breadth):\n        self.length = length\n        self.breadth = breadth\n\n    def area(self):  # overriding\n        return self.length * self.breadth\n\nclass Circle(Shape):\n    def __init__(self, radius):\n        self.radius = radius\n\n    def area(self):\n        return 3.14 * self.radius ** 2\n\nfor shape in [Rectangle(4, 5), Circle(3)]:\n    print(\"Area:\", shape.area())\n\n# Python does not support traditional method overloading by signature.\n# Default arguments can provide similar behavior.\nclass Calculator:\n    def add(self, a, b, c=0):\n        return a + b + c\n\ncalc = Calculator()\nprint(calc.add(2, 3))\nprint(calc.add(2, 3, 4))"
    },
    {
      "id": "Exp07_06",
      "title": "Abstract Class",
      "code": "# Syllabus variation: abstract class and abstract method\nfrom abc import ABC, abstractmethod\n\nclass Appliance(ABC):\n    @abstractmethod\n    def switch_on(self):\n        pass\n\nclass Fan(Appliance):\n    def switch_on(self):\n        print(\"Fan is switched on\")\n\nf = Fan()\nf.switch_on()"
    },
    {
      "id": "Exp08_01",
      "title": "File Write Read Append",
      "code": "# Experiment 8: Write, read and append to a text file\nfile = open(\"sample.txt\", \"w\")\nfile.write(\"Python Programming\\n\")\nfile.write(\"File handling practical\\n\")\nfile.close()\n\nfile = open(\"sample.txt\", \"r\")\nprint(\"File contents:\")\nprint(file.read())\nfile.close()\n\nfile = open(\"sample.txt\", \"a\")\nfile.write(\"New appended line\\n\")\nfile.close()\n\nwith open(\"sample.txt\", \"r\") as file:\n    print(\"After append:\")\n    print(file.read())"
    },
    {
      "id": "Exp08_02",
      "title": "File Readline Readlines Modes",
      "code": "# Variation: read, readline, readlines and file modes\nwith open(\"students.txt\", \"w\") as f:\n    f.write(\"Aarav,85\\nDiya,92\\nKabir,78\\n\")\n\nwith open(\"students.txt\", \"r\") as f:\n    print(\"First line:\", f.readline())\n\nwith open(\"students.txt\", \"r\") as f:\n    print(\"All lines:\", f.readlines())\n\nwith open(\"students.txt\", \"r\") as f:\n    for line in f:\n        print(line.strip())"
    },
    {
      "id": "Exp08_03",
      "title": "Copy Rename Delete File",
      "code": "# Experiment 8: Copy, rename and remove files\nimport shutil\nimport os\n\nwith open(\"original.txt\", \"w\") as f:\n    f.write(\"This file will be copied and renamed.\")\n\nshutil.copy(\"original.txt\", \"copy.txt\")\nprint(\"File copied\")\n\nos.rename(\"copy.txt\", \"renamed_copy.txt\")\nprint(\"File renamed\")\n\nif os.path.exists(\"renamed_copy.txt\"):\n    os.remove(\"renamed_copy.txt\")\n    print(\"Renamed copy deleted\")"
    },
    {
      "id": "Exp08_04",
      "title": "Exception Handling",
      "code": "# Experiment 8: try, except, else and finally\ntry:\n    a = int(input(\"Enter numerator: \"))\n    b = int(input(\"Enter denominator: \"))\n    result = a / b\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero\")\nexcept ValueError:\n    print(\"Please enter valid integers\")\nelse:\n    print(\"Result:\", result)\nfinally:\n    print(\"Program execution completed\")"
    },
    {
      "id": "Exp08_05",
      "title": "Custom Exception",
      "code": "# Variation: raise an exception and define a custom exception\nclass InsufficientMarksError(Exception):\n    pass\n\ntry:\n    marks = float(input(\"Enter marks: \"))\n    if marks < 0 or marks > 100:\n        raise InsufficientMarksError(\"Marks must be between 0 and 100\")\n    print(\"Marks accepted:\", marks)\nexcept InsufficientMarksError as e:\n    print(\"Error:\", e)"
    }
  ],
  "4. Tkinter GUI & SQLite DB": [
    {
      "id": "Exp09_01",
      "title": "Tkinter Basic Label Button",
      "code": "# Experiment 9: Basic Tkinter window, label, entry and button\n# Run in local desktop Python; Tkinter GUI may not work in Colab.\nimport tkinter as tk\n\ndef greet():\n    name = entry.get()\n    result.config(text=\"Hello, \" + name)\n\nroot = tk.Tk()\nroot.title(\"Greeting Application\")\nroot.geometry(\"350x220\")\n\nlabel = tk.Label(root, text=\"Enter your name:\")\nlabel.pack(pady=10)\n\nentry = tk.Entry(root)\nentry.pack(pady=5)\n\nbutton = tk.Button(root, text=\"Greet\", command=greet)\nbutton.pack(pady=10)\n\nresult = tk.Label(root, text=\"\")\nresult.pack(pady=10)\n\nroot.mainloop()"
    },
    {
      "id": "Exp09_02",
      "title": "Tkinter Calculator",
      "code": "# Experiment 9: Tkinter simple addition calculator\nimport tkinter as tk\n\ndef add():\n    try:\n        result_label.config(text=\"Sum: \" + str(float(e1.get()) + float(e2.get())))\n    except ValueError:\n        result_label.config(text=\"Enter valid numbers\")\n\nroot = tk.Tk()\nroot.title(\"Addition Calculator\")\nroot.geometry(\"300x250\")\n\ntk.Label(root, text=\"First number\").pack()\ne1 = tk.Entry(root)\ne1.pack()\n\ntk.Label(root, text=\"Second number\").pack()\ne2 = tk.Entry(root)\ne2.pack()\n\ntk.Button(root, text=\"Add\", command=add).pack(pady=10)\nresult_label = tk.Label(root, text=\"\")\nresult_label.pack()\nroot.mainloop()"
    },
    {
      "id": "Exp09_03",
      "title": "Tkinter Widgets Frame Scale Spinbox",
      "code": "# Experiment 9: Frame, Scale, Spinbox, Checkbutton and Radiobutton\nimport tkinter as tk\n\nroot = tk.Tk()\nroot.title(\"Tkinter Widgets\")\nroot.geometry(\"400x400\")\n\nframe = tk.Frame(root, padx=15, pady=15, bd=2, relief=\"groove\")\nframe.pack(padx=10, pady=10, fill=\"both\")\n\ntk.Label(frame, text=\"Choose your age:\").pack()\nage = tk.Spinbox(frame, from_=15, to=30)\nage.pack()\n\ntk.Label(frame, text=\"Select rating:\").pack()\nrating = tk.Scale(frame, from_=1, to=10, orient=\"horizontal\")\nrating.pack()\n\nchoice = tk.StringVar(value=\"Python\")\ntk.Radiobutton(frame, text=\"Python\", variable=choice, value=\"Python\").pack()\ntk.Radiobutton(frame, text=\"Java\", variable=choice, value=\"Java\").pack()\n\nagree = tk.IntVar()\ntk.Checkbutton(frame, text=\"I agree\", variable=agree).pack()\n\ndef show():\n    output.config(text=f\"Age: {age.get()}, Rating: {rating.get()}, Language: {choice.get()}, Agree: {agree.get()}\")\n\ntk.Button(frame, text=\"Submit\", command=show).pack(pady=8)\noutput = tk.Label(frame, text=\"\")\noutput.pack()\nroot.mainloop()"
    },
    {
      "id": "Exp09_04",
      "title": "Tkinter Listbox Scrollbar",
      "code": "# Experiment 9: Listbox with scrollbar\nimport tkinter as tk\n\nroot = tk.Tk()\nroot.title(\"Listbox and Scrollbar\")\nroot.geometry(\"300x250\")\n\nscrollbar = tk.Scrollbar(root)\nscrollbar.pack(side=\"right\", fill=\"y\")\n\nlistbox = tk.Listbox(root, yscrollcommand=scrollbar.set)\nfor item in [\"Python\", \"Java\", \"C\", \"C++\", \"JavaScript\", \"SQL\", \"HTML\", \"CSS\"]:\n    listbox.insert(tk.END, item)\nlistbox.pack(side=\"left\", fill=\"both\", expand=True)\n\nscrollbar.config(command=listbox.yview)\nroot.mainloop()"
    },
    {
      "id": "Exp10_01",
      "title": "Sqlite Create Insert Select",
      "code": "# Experiment 10: SQLite database connectivity, CREATE, INSERT and SELECT\nimport sqlite3\n\nconnection = sqlite3.connect(\"college.db\")\ncursor = connection.cursor()\n\ncursor.execute(\"\"\"\nCREATE TABLE IF NOT EXISTS Student (\n    roll_no INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    department TEXT,\n    marks REAL\n)\n\"\"\")\n\ncursor.execute(\"DELETE FROM Student\")\nstudents = [\n    (1, \"Aarav\", \"Computer\", 88),\n    (2, \"Diya\", \"IT\", 92),\n    (3, \"Kabir\", \"Computer\", 76)\n]\ncursor.executemany(\"INSERT INTO Student VALUES (?, ?, ?, ?)\", students)\nconnection.commit()\n\ncursor.execute(\"SELECT * FROM Student\")\nfor row in cursor.fetchall():\n    print(row)\n\nconnection.close()"
    },
    {
      "id": "Exp10_02",
      "title": "Sqlite Update Delete Where",
      "code": "# Experiment 10: UPDATE, DELETE and WHERE\nimport sqlite3\n\ncon = sqlite3.connect(\":memory:\")\ncur = con.cursor()\ncur.execute(\"CREATE TABLE Employee(id INTEGER PRIMARY KEY, name TEXT, salary REAL)\")\ncur.executemany(\"INSERT INTO Employee VALUES (?, ?, ?)\", [\n    (1, \"Aarav\", 30000), (2, \"Diya\", 45000), (3, \"Kabir\", 25000)\n])\n\ncur.execute(\"UPDATE Employee SET salary = ? WHERE id = ?\", (50000, 1))\ncur.execute(\"DELETE FROM Employee WHERE id = ?\", (3,))\ncon.commit()\n\ncur.execute(\"SELECT * FROM Employee\")\nprint(cur.fetchall())\ncon.close()"
    },
    {
      "id": "Exp10_03",
      "title": "Sqlite And Or Like Orderby",
      "code": "# Experiment 10: AND, OR, LIKE and ORDER BY clauses\nimport sqlite3\n\ncon = sqlite3.connect(\":memory:\")\ncur = con.cursor()\ncur.execute(\"CREATE TABLE Student(id INTEGER, name TEXT, marks INTEGER)\")\ncur.executemany(\"INSERT INTO Student VALUES (?, ?, ?)\", [\n    (1, \"Aarav\", 85), (2, \"Diya\", 92), (3, \"Anaya\", 78), (4, \"Kabir\", 65)\n])\n\nprint(\"AND:\")\ncur.execute(\"SELECT * FROM Student WHERE marks > 70 AND marks < 90\")\nprint(cur.fetchall())\n\nprint(\"OR:\")\ncur.execute(\"SELECT * FROM Student WHERE name = 'Diya' OR marks < 70\")\nprint(cur.fetchall())\n\nprint(\"LIKE:\")\ncur.execute(\"SELECT * FROM Student WHERE name LIKE 'A%'\")\nprint(cur.fetchall())\n\nprint(\"ORDER BY:\")\ncur.execute(\"SELECT * FROM Student ORDER BY marks DESC\")\nprint(cur.fetchall())\ncon.close()"
    },
    {
      "id": "Exp10_04",
      "title": "Sqlite Aggregate Groupby",
      "code": "# Variation: aggregate functions and GROUP BY\nimport sqlite3\n\ncon = sqlite3.connect(\":memory:\")\ncur = con.cursor()\ncur.execute(\"CREATE TABLE Result(name TEXT, department TEXT, marks INTEGER)\")\ncur.executemany(\"INSERT INTO Result VALUES (?, ?, ?)\", [\n    (\"Aarav\", \"CE\", 85), (\"Diya\", \"IT\", 92),\n    (\"Kabir\", \"CE\", 75), (\"Anaya\", \"IT\", 88)\n])\n\ncur.execute(\"SELECT COUNT(*), AVG(marks), MAX(marks), MIN(marks), SUM(marks) FROM Result\")\nprint(\"Aggregate:\", cur.fetchone())\n\ncur.execute(\"SELECT department, AVG(marks) FROM Result GROUP BY department\")\nprint(\"Department-wise average:\")\nfor row in cur.fetchall():\n    print(row)\ncon.close()"
    }
  ],
  "5. Data Science, Flask & Extras": [
    {
      "id": "Exp11_01",
      "title": "Numpy Array Creation Operations",
      "code": "# Experiment 11: NumPy array creation and common operations\nimport numpy as np\n\na = np.array([1, 2, 3, 4, 5])\nb = np.array([10, 20, 30, 40, 50])\nprint(\"Array:\", a)\nprint(\"Zeros:\", np.zeros(5))\nprint(\"Ones:\", np.ones((2, 3)))\nprint(\"Range:\", np.arange(1, 10, 2))\nprint(\"Linspace:\", np.linspace(0, 1, 5))\nprint(\"Add:\", a + b)\nprint(\"Subtract:\", b - a)\nprint(\"Multiply:\", a * b)\nprint(\"Divide:\", b / a)\nprint(\"Square:\", np.square(a))\nprint(\"Mean:\", np.mean(a))\nprint(\"Median:\", np.median(a))\nprint(\"Sum:\", np.sum(a))\nprint(\"Maximum:\", np.max(a))\nprint(\"Reshape:\", a.reshape(5, 1))"
    },
    {
      "id": "Exp11_02",
      "title": "Numpy 2D Indexing Slicing",
      "code": "# Experiment 11: NumPy 2D arrays, indexing, slicing and transpose\nimport numpy as np\n\nmatrix = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])\nprint(\"Matrix:\\n\", matrix)\nprint(\"Shape:\", matrix.shape)\nprint(\"Dimensions:\", matrix.ndim)\nprint(\"Element:\", matrix[1, 2])\nprint(\"First row:\", matrix[0, :])\nprint(\"Second column:\", matrix[:, 1])\nprint(\"Submatrix:\\n\", matrix[0:2, 1:3])\nprint(\"Transpose:\\n\", matrix.T)\nprint(\"Row sums:\", matrix.sum(axis=1))\nprint(\"Column sums:\", matrix.sum(axis=0))"
    },
    {
      "id": "Exp11_03",
      "title": "Pandas Series Dataframe",
      "code": "# Experiment 11: Pandas Series and DataFrame\nimport pandas as pd\n\nseries = pd.Series([85, 92, 78], index=[\"Aarav\", \"Diya\", \"Kabir\"])\nprint(\"Series:\")\nprint(series)\n\ndata = {\n    \"Name\": [\"Aarav\", \"Diya\", \"Kabir\", \"Anaya\"],\n    \"Department\": [\"CE\", \"IT\", \"CE\", \"IT\"],\n    \"Marks\": [85, 92, 78, 88]\n}\ndf = pd.DataFrame(data)\nprint(\"DataFrame:\")\nprint(df)\nprint(\"Head:\\n\", df.head())\nprint(\"Description:\\n\", df.describe())\nprint(\"Marks column:\\n\", df[\"Marks\"])\nprint(\"Rows with marks > 80:\\n\", df[df[\"Marks\"] > 80])\nprint(\"Shape:\", df.shape)"
    },
    {
      "id": "Exp11_04",
      "title": "Pandas Groupby Aggregate Merge",
      "code": "# Experiment 11: Pandas groupby, aggregate and merge\nimport pandas as pd\n\nstudents = pd.DataFrame({\n    \"ID\": [1, 2, 3, 4],\n    \"Name\": [\"Aarav\", \"Diya\", \"Kabir\", \"Anaya\"],\n    \"Department\": [\"CE\", \"IT\", \"CE\", \"IT\"],\n    \"Marks\": [85, 92, 75, 88]\n})\nprint(\"Group by:\")\nprint(students.groupby(\"Department\")[\"Marks\"].mean())\n\nprint(\"Aggregate:\")\nprint(students.groupby(\"Department\").agg(\n    Average_Marks=(\"Marks\", \"mean\"),\n    Maximum_Marks=(\"Marks\", \"max\"),\n    Student_Count=(\"ID\", \"count\")\n))\n\nattendance = pd.DataFrame({\n    \"ID\": [1, 2, 3, 4],\n    \"Attendance\": [90, 95, 80, 88]\n})\nmerged = pd.merge(students, attendance, on=\"ID\")\nprint(\"Merged DataFrame:\")\nprint(merged)"
    },
    {
      "id": "Exp11_05",
      "title": "Matplotlib All Common Plots",
      "code": "# Experiment 11: Matplotlib line, bar, scatter, histogram and pie charts\nimport matplotlib.pyplot as plt\n\n# Line plot\nx = [1, 2, 3, 4, 5]\ny = [10, 20, 15, 25, 30]\nplt.figure()\nplt.plot(x, y, marker=\"o\", linestyle=\"-\", label=\"Sales\")\nplt.title(\"Line Plot\")\nplt.xlabel(\"Day\")\nplt.ylabel(\"Sales\")\nplt.grid(True)\nplt.legend()\nplt.show()\n\n# Bar chart\nplt.figure()\nplt.bar([\"A\", \"B\", \"C\"], [40, 55, 35])\nplt.title(\"Bar Chart\")\nplt.xlabel(\"Category\")\nplt.ylabel(\"Value\")\nplt.show()\n\n# Scatter plot\nplt.figure()\nplt.scatter([1, 2, 3, 4], [5, 7, 6, 9])\nplt.title(\"Scatter Plot\")\nplt.show()\n\n# Histogram\nplt.figure()\nplt.hist([10, 12, 12, 13, 15, 15, 15, 18, 20], bins=5)\nplt.title(\"Histogram\")\nplt.show()\n\n# Pie chart\nplt.figure()\nplt.pie([40, 30, 20, 10], labels=[\"A\", \"B\", \"C\", \"D\"], autopct=\"%1.1f%%\")\nplt.title(\"Pie Chart\")\nplt.show()"
    },
    {
      "id": "Exp11_06",
      "title": "Matplotlib Subplots",
      "code": "# Experiment 11: Matplotlib subplot()\nimport matplotlib.pyplot as plt\n\nx = [1, 2, 3, 4]\ny = [2, 4, 6, 8]\n\nfig, axes = plt.subplots(2, 2, figsize=(8, 6))\n\naxes[0, 0].plot(x, y, marker=\"o\")\naxes[0, 0].set_title(\"Line\")\n\naxes[0, 1].bar([\"A\", \"B\", \"C\"], [3, 5, 2])\naxes[0, 1].set_title(\"Bar\")\n\naxes[1, 0].scatter(x, y)\naxes[1, 0].set_title(\"Scatter\")\n\naxes[1, 1].hist([1, 2, 2, 3, 3, 3, 4], bins=4)\naxes[1, 1].set_title(\"Histogram\")\n\nplt.tight_layout()\nplt.show()"
    },
    {
      "id": "Exp11_07",
      "title": "Sklearn Simple Ml Model",
      "code": "# Syllabus variation: simple machine learning using scikit-learn\n# Example: predict marks from hours studied using linear regression\nimport numpy as np\nfrom sklearn.linear_model import LinearRegression\n\nX = np.array([[1], [2], [3], [4], [5]])\ny = np.array([35, 40, 50, 60, 70])\n\nmodel = LinearRegression()\nmodel.fit(X, y)\n\nhours = np.array([[6]])\nprediction = model.predict(hours)\nprint(\"Predicted marks for 6 hours:\", prediction[0])\nprint(\"Model coefficient:\", model.coef_[0])\nprint(\"Model intercept:\", model.intercept_)"
    },
    {
      "id": "Exp12_01",
      "title": "Flask Simple Web App",
      "code": "# Experiment 12: Simple Flask web application\n# Install if required: %pip install flask\nfrom flask import Flask\n\napp = Flask(__name__)\n\n@app.route(\"/\")\ndef home():\n    return \"<h1>Welcome to my Python Web Application</h1>\"\n\n@app.route(\"/about\")\ndef about():\n    return \"<h2>About Page</h2><p>This is a Flask application.</p>\"\n\nif __name__ == \"__main__\":\n    app.run(debug=True, use_reloader=False)"
    },
    {
      "id": "Exp12_02",
      "title": "Flask Dynamic Route",
      "code": "# Experiment 12: Flask dynamic route and query parameter\n# Install if required: %pip install flask\nfrom flask import Flask, request\n\napp = Flask(__name__)\n\n@app.route(\"/\")\ndef home():\n    name = request.args.get(\"name\", \"Student\")\n    return f\"<h1>Hello, {name}!</h1>\"\n\n@app.route(\"/square/<int:number>\")\ndef square(number):\n    return {\"number\": number, \"square\": number * number}\n\nif __name__ == \"__main__\":\n    app.run(debug=True, use_reloader=False)"
    },
    {
      "id": "Exp12_03",
      "title": "Flask Rest Api Crud",
      "code": "# Experiment 12: Basic REST API for a book collection (in-memory example)\n# Install if required: %pip install flask\nfrom flask import Flask, request, jsonify\n\napp = Flask(__name__)\nbooks = [\n    {\"id\": 1, \"title\": \"Python Basics\", \"author\": \"A. Shah\"},\n    {\"id\": 2, \"title\": \"Web Development\", \"author\": \"R. Mehta\"}\n]\n\n@app.route(\"/books\", methods=[\"GET\"])\ndef get_books():\n    return jsonify(books)\n\n@app.route(\"/books/<int:book_id>\", methods=[\"GET\"])\ndef get_book(book_id):\n    book = next((b for b in books if b[\"id\"] == book_id), None)\n    if book is None:\n        return jsonify({\"error\": \"Book not found\"}), 404\n    return jsonify(book)\n\n@app.route(\"/books\", methods=[\"POST\"])\ndef add_book():\n    data = request.get_json()\n    new_id = max([b[\"id\"] for b in books], default=0) + 1\n    book = {\"id\": new_id, \"title\": data[\"title\"], \"author\": data[\"author\"]}\n    books.append(book)\n    return jsonify(book), 201\n\n@app.route(\"/books/<int:book_id>\", methods=[\"PUT\"])\ndef update_book(book_id):\n    book = next((b for b in books if b[\"id\"] == book_id), None)\n    if book is None:\n        return jsonify({\"error\": \"Book not found\"}), 404\n    data = request.get_json()\n    book[\"title\"] = data.get(\"title\", book[\"title\"])\n    book[\"author\"] = data.get(\"author\", book[\"author\"])\n    return jsonify(book)\n\n@app.route(\"/books/<int:book_id>\", methods=[\"DELETE\"])\ndef delete_book(book_id):\n    global books\n    books = [b for b in books if b[\"id\"] != book_id]\n    return jsonify({\"message\": \"Delete request processed\"})\n\nif __name__ == \"__main__\":\n    app.run(debug=True, use_reloader=False)"
    },
    {
      "id": "Extra_04",
      "title": "Regular Expressions",
      "code": "# Syllabus variation: regular expressions\nimport re\n\ntext = \"Contact us at student@example.com or admin@college.edu\"\nemails = re.findall(r\"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\", text)\nprint(\"Emails:\", emails)\n\nmobile = input(\"Enter a 10-digit mobile number: \")\nif re.fullmatch(r\"[6-9]\\d{9}\", mobile):\n    print(\"Valid mobile number\")\nelse:\n    print(\"Invalid mobile number\")"
    },
    {
      "id": "Extra_05",
      "title": "Json File Handling",
      "code": "# Syllabus variation: read and write JSON data\nimport json\n\nstudent = {\"name\": \"Aarav\", \"roll\": 12, \"marks\": [85, 90, 88]}\n\nwith open(\"student.json\", \"w\") as file:\n    json.dump(student, file, indent=4)\n\nwith open(\"student.json\", \"r\") as file:\n    data = json.load(file)\n\nprint(data)\nprint(\"Name:\", data[\"name\"])"
    },
    {
      "id": "Extra_06",
      "title": "Networking Socket Localhost",
      "code": "# Syllabus variation: basic client-server networking on localhost\n# Run the SERVER section first in one notebook cell.\n# Then run the CLIENT section in a second cell.\n# SERVER:\nimport socket\n\nserver = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\nserver.bind((\"127.0.0.1\", 5001))\nserver.listen(1)\nprint(\"Server waiting on localhost:5001\")\nconn, address = server.accept()\nprint(\"Connected:\", address)\nmessage = conn.recv(1024).decode()\nprint(\"Client says:\", message)\nconn.send(\"Message received\".encode())\nconn.close()\nserver.close()\n\n# CLIENT (run separately after server starts):\n# import socket\n# client = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\n# client.connect((\"127.0.0.1\", 5001))\n# client.send(\"Hello Server\".encode())\n# print(client.recv(1024).decode())\n# client.close()"
    },
    {
      "id": "Extra_07",
      "title": "Beautifulsoup Web Scraping",
      "code": "# Syllabus variation: basic HTML parsing with BeautifulSoup\n# Install if required: %pip install beautifulsoup4\nfrom bs4 import BeautifulSoup\n\nhtml = \"\"\"\n<html>\n<head><title>College Page</title></head>\n<body>\n<h1>Python Lab</h1>\n<p class=\"info\">Welcome students</p>\n<a href=\"https://example.com\">Example</a>\n</body>\n</html>\n\"\"\"\n\nsoup = BeautifulSoup(html, \"html.parser\")\nprint(\"Title:\", soup.title.text)\nprint(\"Heading:\", soup.h1.text)\nprint(\"Paragraph:\", soup.find(\"p\", class_=\"info\").text)\nprint(\"Link:\", soup.find(\"a\")[\"href\"])"
    },
    {
      "id": "Extra_08",
      "title": "Asyncio Basics",
      "code": "# Syllabus variation: asynchronous programming using asyncio\nimport asyncio\n\nasync def task(name, seconds):\n    print(name, \"started\")\n    await asyncio.sleep(seconds)\n    print(name, \"finished\")\n\nasync def main():\n    await asyncio.gather(\n        task(\"Task 1\", 2),\n        task(\"Task 2\", 1)\n    )\n\n# In a normal Python script, use: asyncio.run(main())\n# In Jupyter/Colab, use:\nawait main()"
    }
  ]
};

    const btn = document.createElement("div");
    btn.id = "sc-btn";
    btn.innerText = "c";
    btn.style.cssText = "position:fixed;top:5px;right:32px;z-index:999999;color:#666;font:13px monospace;cursor:pointer;padding:2px 6px;user-select:none;";

    const box = document.createElement("div");
    box.style.cssText = "display:none;position:fixed;top:30px;right:32px;width:330px;max-height:460px;overflow-y:auto;background:#141416;border:1px solid #333;border-radius:8px;padding:10px;z-index:999999;color:#fff;font:12px sans-serif;box-shadow:0 8px 24px rgba(0,0,0,0.5);";

    function renderHome(q = "") {
      box.innerHTML = `<input id="sc-g" placeholder="Search all 62 codes..." value="${q}" style="width:100%;padding:7px 9px;margin-bottom:8px;background:#222226;color:#fff;border:1px solid #3f3f46;border-radius:5px;outline:none;font-size:12px;"><div id="sc-b"></div>`;
      const inp = document.getElementById("sc-g");
      const body = document.getElementById("sc-b");
      function update(val) {
        body.innerHTML = "";
        const s = val.trim().toLowerCase();
        if (!s) {
          Object.keys(data).forEach(cat => {
            const d = document.createElement("div");
            d.style.cssText = "padding:10px;margin-bottom:6px;background:#1e1e22;border:1px solid #2b2b30;border-radius:6px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;";
            d.innerHTML = `<b>${cat}</b><span style="color:#888">${data[cat].length}</span>`;
            d.onclick = (e) => {
              e.stopPropagation();
              showCat(cat);
            };
            body.appendChild(d);
          });
        } else {
          Object.keys(data).forEach(cat => {
            data[cat].filter(e => (e.id + " " + e.title + " " + e.code).toLowerCase().includes(s)).forEach(e => body.appendChild(makeItem(e)));
          });
        }
      }
      inp.oninput = ev => update(ev.target.value);
      update(q);
      inp.focus();
    }

    function showCat(cat) {
      box.innerHTML = `<div style="display:flex;gap:6px;margin-bottom:8px;"><button id="sc-bk" style="padding:4px 10px;background:#27272a;color:#fff;border:none;border-radius:4px;cursor:pointer;">← Back</button><span style="padding:5px 4px;color:#aaa;font-weight:600;">${cat}</span></div><div id="sc-l"></div>`;
      document.getElementById("sc-bk").onclick = (e) => {
        e.stopPropagation();
        renderHome("");
      };
      const lst = document.getElementById("sc-l");
      data[cat].forEach(e => lst.appendChild(makeItem(e)));
    }

    function makeItem(e) {
      const d = document.createElement("div");
      d.style.cssText = "padding:9px;margin-bottom:6px;background:#1e1e22;border:1px solid #2b2b30;border-radius:6px;cursor:pointer;";
      d.innerHTML = `<span style="background:#27272c;padding:2px 5px;border-radius:3px;margin-right:6px;font-family:monospace;">${e.id}</span>${e.title}`;
      d.onclick = (ev) => {
        ev.stopPropagation();
        navigator.clipboard.writeText(e.code);
        d.innerHTML = `<span style="color:#4ade80;">✓ Copied! Paste with Ctrl+V</span>`;
        setTimeout(() => { box.style.display = "none"; renderHome(""); }, 550);
      };
      return d;
    }

    btn.onclick = (e) => {
      e.stopPropagation();
      const open = box.style.display === "none";
      box.style.display = open ? "block" : "none";
      if (open) renderHome("");
    };

    document.addEventListener("click", (e) => {
      if (box.style.display === "block" && !box.contains(e.target) && e.target !== btn) {
        box.style.display = "none";
      }
    }, true);

    document.body.appendChild(btn);
    document.body.appendChild(box);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup); else setup();
})();
