
export const languageData = {
  c: { name: 'C' },
  python: { name: 'Python' },
  cpp: { name: 'C++' },
  java: { name: 'Java' },
  rust: { name: 'Rust' },
};

export type LanguageKey = keyof typeof languageData;
export type Topic = { title: string; description: string; slug: string };

export const topicsData: { [key: string]: Topic[] } = {
  beginner: [
    { title: 'Hello, World!', description: 'The classic first program.', slug: 'hello-world' },
    { title: 'Variables & Data Types', description: 'Storing and using data.', slug: 'variables-data-types' },
    { title: 'Operators', description: 'Performing calculations.', slug: 'operators' },
    { title: 'Conditional Statements', description: 'Making decisions in code.', slug: 'conditional-statements' },
    { title: 'User Input', description: 'Getting input from the user.', slug: 'user-input' },
  ],
  intermediate: [
    { title: 'Loops', description: 'Repeating actions.', slug: 'loops' },
    { title: 'Functions', description: 'Organizing code into blocks.', slug: 'functions' },
    { title: 'Arrays & Lists', description: 'Working with collections.', slug: 'arrays-lists' },
    { title: 'Strings', description: 'Manipulating text.', slug: 'strings' },
    { title: 'Error Handling', description: 'Managing potential errors gracefully.', slug: 'error-handling' },
  ],
  advanced: [
    { title: 'Pointers & Memory', description: 'Understanding memory.', slug: 'pointers-memory' },
    { title: 'Object-Oriented Programming', description: 'Modeling real-world objects.', slug: 'object-oriented-programming' },
    { title: 'File I/O', description: 'Reading from and writing to files.', slug: 'file-io' },
    { title: 'Data Structures', description: 'Advanced data organization.', slug: 'data-structures' },
    { title: 'Modules & Libraries', description: 'Using and organizing external code.', slug: 'modules-libraries' },
  ],
  expert: [
    { title: 'Algorithms', description: 'Solving complex problems.', slug: 'algorithms' },
    { title: 'Concurrency', description: 'Running tasks in parallel.', slug: 'concurrency' },
    { title: 'Networking', description: 'Communicating over networks.', slug: 'networking' },
    { title: 'Advanced Language Features', description: 'Mastering the language.', slug: 'advanced-language-features' },
    { title: 'Metaprogramming', description: 'Writing code that manipulates code.', slug: 'metaprogramming' },
  ],
};

type ContentItem = {
  type: 'paragraph' | 'code';
  value: string;
};

type LearningContent = {
  [lang in LanguageKey]: {
    [topicSlug: string]: {
      title: string;
      explanation: { 
        subheading: string; 
        content: ContentItem[];
      }[];
      example: string;
    }
  }
};


export const learningContent: LearningContent = {
  c: {
    'hello-world': {
      title: 'Hello, World!',
      explanation: [
        {
          subheading: 'What is "Hello, World!"?',
          content: [
            { type: 'paragraph', value: 'The <code>"Hello, World!"</code> program is a classic tradition in computer programming. It\'s often the very first program a developer writes in a new language. Its purpose is simple: to print the phrase "Hello, World!" to the screen. This confirms that your environment is set up correctly and you can run a basic program.' },
          ]
        },
        {
          subheading: 'The Code Explained',
          content: [
            { type: 'paragraph', value: 'In C, we need to tell our program to use a pre-existing "library" of code for input and output. We do this with <code>#include <stdio.h></code>. This line gives us access to tools like the <code>printf</code> function.' },
            { type: 'paragraph', value: 'Every executable C program starts running in a function called <code>main</code>. The <code>printf</code> function then "prints" the text inside the quotes to the console. The <code>\\n</code> is a special character that means "new line," which moves the cursor down for any subsequent output.' }
          ]
        }
      ],
      example: `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`,
    },
    'variables-data-types': {
      title: 'Variables & Data Types',
      explanation: [
        {
            subheading: 'What is a Variable?',
            content: [
              { type: 'paragraph', value: 'Imagine you need to store a piece of information in a program, like a person\'s age. A <code>variable</code> is a name you give to a storage location in the computer\'s memory where you can keep that information. By using a name (like <code>userAge</code>), you make it easy to refer back to that piece of data later in your code.' }
            ]
        },
        {
            subheading: 'Declaring a Variable',
            content: [
              { type: 'paragraph', value: 'Before you can use a variable in C, you must <code>declare</code> it. A declaration tells the computer two important things: the variable\'s name and its <code>data type</code> (what kind of data it will hold). For example, to declare a variable for storing a whole number (an integer), you would write:' },
              { type: 'code', value: 'int age;'},
              { type: 'paragraph', value: 'This tells the C compiler, "I\'m going to need a spot in memory to hold an integer, and I want to call it \'age\'."' }
            ]
        },
        {
            subheading: 'Assigning a Value',
            content: [
              { type: 'paragraph', value: 'After declaring a variable, you can give it a value using the assignment operator, which is the equals sign (<code>=</code>). For example: <code>age = 30;</code>. It\'s very common to declare and assign a value in a single step, which is called initialization:'},
              { type: 'code', value: 'int age = 30;'}
            ]
        },
        {
            subheading: 'Common Data Types',
            content: [
              { type: 'paragraph', value: 'C has several fundamental data types: <ul><li><code>int</code>: Used for whole numbers (e.g., -5, 0, 42).</li><li><code>float</code>: Used for single-precision decimal numbers (e.g., 3.14, -0.5).</li><li><code>double</code>: Used for double-precision decimal numbers, which are more precise than floats.</li><li><code>char</code>: Used for single characters (e.g., \'A\', \'$\').</li></ul>Choosing the right data type is important for memory efficiency and correctness.' }
            ]
        }
      ],
      example: `#include <stdio.h>

int main() {
    // Declare an integer variable and assign it a value.
    int age = 30;
    
    // Declare a float (decimal number) variable.
    float price = 19.99;
    
    // Declare a character variable.
    char grade = 'A';

    // To print variables, we use format specifiers inside the string.
    // %d is for integers, %.2f is for floats with 2 decimal places, %c is for characters.
    printf("Age: %d\\n", age);
    printf("Price: %.2f\\n", price);
    printf("Grade: %c\\n", grade);

    return 0;
}`,
    },
    'operators': {
        title: 'Operators',
        explanation: [
            {
                subheading: 'What are Operators?',
                content: [
                  { type: 'paragraph', value: '<code>Operators</code> are special symbols that tell the computer to perform specific mathematical or logical operations. They are the building blocks of most calculations and decisions in your code.' }
                ]
            },
            {
                subheading: 'Arithmetic Operators',
                content: [
                  { type: 'paragraph', value: 'These are used for basic math. The most common are: <ul><li><code>+</code> (addition)</li><li><code>-</code> (subtraction)</li><li><code>*</code> (multiplication)</li><li><code>/</code> (division)</li></ul>A less common but useful one is the <code>%</code> (modulus) operator, which gives you the remainder of a division.' },
                  { type: 'code', value: 'int remainder = 10 % 3; // remainder is 1' }
                ]
            },
            {
                subheading: 'Relational Operators',
                content: [
                  { type: 'paragraph', value: 'These are used to compare two values. They include <code>==</code> (is equal to), <code>!=</code> (is not equal to), <code>&gt;</code> (greater than), and <code>&lt;</code> (less than). These comparisons always produce a result of either <code>1</code> (true) or <code>0</code> (false) in C.' }
                ]
            }
        ],
        example: `#include <stdio.h>

int main() {
    int a = 10;
    int b = 4;
    
    // Arithmetic operations
    int sum = a + b;      // sum is 14
    int remainder = a % b;  // remainder is 2

    printf("Sum: %d\\n", sum);
    printf("Remainder: %d\\n", remainder);

    // Relational operation
    // The expression 'a > b' evaluates to 1 (true)
    int is_a_greater = a > b; 
    printf("Is a > b? %d\\n", is_a_greater);

    return 0;
}`
    },
    'conditional-statements': {
        title: 'Conditional Statements',
        explanation: [
            {
                subheading: 'Making Decisions in Code',
                content: [
                  { type: 'paragraph', value: 'How can a program make decisions? It uses conditional statements. This allows you to run different pieces of code depending on whether a certain condition is true or false. This is the foundation of making your programs "smart".' }
                ]
            },
            {
                subheading: 'The `if` Statement',
                content: [
                  { type: 'paragraph', value: 'The most fundamental conditional statement is the <code>if</code> statement. You provide it a condition in parentheses. If that condition evaluates to true (any non-zero value in C), the code block in the curly braces <code>{}</code> is executed. If the condition is false, the block is skipped entirely.' },
                  { type: 'code', value: `int temperature = 25;
if (temperature > 20) {
    printf("It's a warm day!\\n");
}` }
                ]
            },
            {
                subheading: 'Adding Alternatives with `else`',
                content: [
                  { type: 'paragraph', value: 'You can add an <code>else</code> block, which provides an alternative set of code to run if the <code>if</code> condition is false. This creates an "either/or" choice in your code.' }
                ]
            },
            {
                subheading: 'Chaining Conditions with `else if`',
                content: [
                  { type: 'paragraph', value: 'For more complex decisions with multiple possibilities, you can chain conditions together using <code>else if</code>. The program checks each condition in order. As soon as it finds one that is true, it runs that block of code and skips the rest of the chain.' }
                ]
            }
        ],
        example: `#include <stdio.h>

int main() {
    int score = 85;

    // The program checks this first. 85 is not >= 90, so this condition is false.
    if (score >= 90) {
        printf("Grade: A\\n");
    // Since the first condition was false, it checks this one. 85 is >= 80, so this is true.
    } else if (score >= 80) {
        // This code runs, and the rest of the if-else chain is skipped.
        printf("Grade: B\\n");
    // This block is never reached.
    } else {
        printf("Grade: C or lower\\n");
    }

    return 0;
}`
    },
    'user-input': {
      title: 'User Input',
      explanation: [
        {
          subheading: 'Interactive Programs',
          content: [
            { type: 'paragraph', value: 'To make your programs interactive, you need a way to get input from the user. In C, the most common function for reading formatted input from the keyboard is <code>scanf</code>.' },
          ]
        },
        {
          subheading: 'Using `scanf`',
          content: [
            { type: 'paragraph', value: 'The <code>scanf</code> function is the counterpart to <code>printf</code>. You provide it with a format specifier (like <code>%d</code> for an integer) to tell it what kind of data to expect. Crucially, you must also provide the memory address of the variable where you want to store the input. You do this using the address-of operator (<code>&</code>).' },
            { type: 'paragraph', value: 'For example, <code>scanf("%d", &age);</code> tells the program to wait for the user to type an integer, and then store that integer at the memory location of the `age` variable.' }
          ]
        }
      ],
      example: `#include <stdio.h>

int main() {
    int age;

    printf("Please enter your age: ");
    
    // Wait for user input and store it in the 'age' variable.
    scanf("%d", &age);
    
    printf("You are %d years old.\\n", age);

    return 0;
}`,
    },
    'loops': {
        title: 'Loops',
        explanation: [{
            subheading: 'What are Loops?',
            content: [
              { type: 'paragraph', value: 'A <code>loop</code> is a control structure used to repeat a block of code as long as a specified condition is true. This saves you from writing the same code over and over again.' }
            ]
        },{
            subheading: 'The `for` Loop',
            content: [
              { type: 'paragraph', value: 'The <code>for</code> loop is ideal when you know in advance how many times you want to execute the loop. It has three parts separated by semicolons: <br>1. Initialization: Runs once at the very beginning (e.g., <code>int i = 0</code>).<br>2. Condition: Checked before each loop iteration. If it\'s true, the loop runs.<br>3. Increment: Runs at the end of each loop iteration (e.g., <code>i++</code>).' }
            ]
        },{
            subheading: 'The `while` Loop',
            content: [
              { type: 'paragraph', value: 'The <code>while</code> loop is simpler. It just checks a condition. If the condition is true, it runs the code block. It\'s up to you to make sure something inside the loop eventually makes the condition false, otherwise it will run forever!' }
            ]
        }],
        example: `#include <stdio.h>

int main() {
    printf("For loop from 1 to 3:\\n");
    // 1. Set i to 1.  2. Loop as long as i <= 3.  3. Add 1 to i after each loop.
    for (int i = 1; i <= 3; i++) {
        printf("i is now %d\\n", i);
    }

    printf("\\nWhile loop counting down from 3:\\n");
    int j = 3;
    while (j > 0) {
        printf("j is now %d\\n", j);
        j = j - 1; // Decrement j to eventually end the loop.
    }

    return 0;
}`
    },
    'functions': {
        title: 'Functions',
        explanation: [{
            subheading: 'What are Functions?',
            content: [
              { type: 'paragraph', value: 'A <code>function</code> is a self-contained block of code that performs a specific task. Using functions helps you break a large program into smaller, more manageable pieces. This makes your code easier to read, test, and reuse.' }
            ]
        },{
            subheading: 'Anatomy of a Function',
            content: [
              { type: 'paragraph', value: 'A function definition has a few key parts:<br>1. Return Type: The data type of the value the function will send back (e.g., <code>int</code>). Use <code>void</code> if it returns nothing.<br>2. Function Name: A name you choose for the function.<br>3. Parameters: A list of variables in parentheses that the function accepts as input.<br>4. Body: The code inside curly braces <code>{}</code> that performs the task.' }
            ]
        },{
            subheading: 'Returning a Value',
            content: [
              { type: 'paragraph', value: 'The <code>return</code> statement sends a value back to the code that called the function.' }
            ]
        }],
        example: `#include <stdio.h>

// This function is named 'add'. It accepts two integer parameters, 'a' and 'b'.
// It returns a value of type 'int'.
int add(int a, int b) {
    int sum = a + b;
    return sum; // Send the result back.
}

int main() {
    // We "call" the function and store its return value in a variable.
    int result = add(5, 3); 
    printf("The result of the add function is: %d\\n", result);
    return 0;
}`
    },
    'arrays-lists': {
        title: 'Arrays',
        explanation: [{
            subheading: 'What are Arrays?',
            content: [
              { type: 'paragraph', value: 'An <code>array</code> is a data structure that can store a fixed-size collection of elements of the same data type. Think of it as a numbered list of boxes, where each box holds the same kind of item.' }
            ]
        },{
            subheading: 'Declaring an Array',
            content: [
              { type: 'paragraph', value: 'When you declare an array, you specify the data type of its elements and the number of elements it can hold in square brackets <code>[]</code>. For example, <code>int scores[5];</code> creates an array that can hold 5 integers.' }
            ]
        },{
            subheading: 'Accessing Elements',
            content: [
              { type: 'paragraph', value: 'You access individual elements in an array using an <code>index</code>. The most important thing to remember is that indexing starts at <code>0</code>. So, in an array of 5 elements, the first element is at index <code>0</code> and the last element is at index <code>4</code>.' }
            ]
        }],
        example: `#include <stdio.h>

int main() {
    // Declare an array of 5 integers and initialize it with values.
    int numbers[5] = {10, 20, 30, 40, 50};

    // Access the element at index 2 (the third element).
    int third_number = numbers[2];
    printf("The third element is: %d\\n", third_number);

    // Change the value of the first element (at index 0).
    numbers[0] = 5;
    printf("The first element is now: %d\\n", numbers[0]);

    // You can use a loop to iterate over the array elements.
    for (int i = 0; i < 5; i++) {
        printf("Element at index %d is %d\\n", i, numbers[i]);
    }

    return 0;
}`
    },
    'strings': {
      title: 'Strings',
      explanation: [{
          subheading: 'Strings in C',
          content: [
            { type: 'paragraph', value: 'In C, a <code>string</code> is not a built-in data type. Instead, it\'s implemented as an <code>array of characters</code>. To signify the end of the string, C uses a special character called the <code>null character</code>, which is written as <code>\'\\0\'</code>.' }
          ]
      },{
          subheading: 'Null Terminator',
          content: [
            { type: 'paragraph', value: 'So, when you create the string "Hello", the computer stores it in memory as an array of 6 characters: <code>\'H\', \'e\', \'l\', \'l\', \'o\', \'\\0\'</code>. This null terminator is very important because it\'s how functions that work with strings know where they end.' }
          ]
      },{
          subheading: 'String Library',
          content: [
            { type: 'paragraph', value: 'Because strings are arrays, you need to use functions from the <code>&lt;string.h&gt;</code> library to work with them. For example, you can\'t assign one string to another with <code>=</code>; you must use the <code>strcpy</code> (string copy) function.' }
          ]
      }],
      example: `#include <stdio.h>
#include <string.h> // Include the string library for functions like strcpy and strlen

int main() {
    // Declare a character array to hold a string.
    // Make sure it's large enough for the text and the null terminator!
    char greeting[20];

    // Copy the string "Hello" into our array.
    strcpy(greeting, "Hello");

    printf("%s\\n", greeting);
    
    // strlen() returns the length of the string, not counting the null terminator.
    printf("Length of the string: %zu\\n", strlen(greeting));
    
    return 0;
}`
    },
    'error-handling': {
      title: 'Error Handling',
      explanation: [
        {
          subheading: 'Checking for Errors',
          content: [
            { type: 'paragraph', value: 'In C, error handling is often a manual process. Many standard library functions will return a special value to indicate that an error has occurred. It is the programmer\'s responsibility to check for these values.' },
          ]
        },
        {
          subheading: 'Common Patterns',
          content: [
            { type: 'paragraph', value: 'A common pattern is for functions that return a pointer to return <code>NULL</code> on failure. For example, <code>fopen()</code> will return `NULL` if it cannot open the requested file. Functions that return an integer might return <code>-1</code> or another non-zero value to signal an error.' },
            { type: 'paragraph', value: 'The global variable <code>errno</code> is often set by system calls and library functions to a specific error code. You can include <code>&lt;errno.h&gt;</code> and use the <code>perror</code> function to print a human-readable error message corresponding to the current value of `errno`.' }
          ]
        }
      ],
      example: `#include <stdio.h>
#include <errno.h>

int main() {
    FILE *pFile;

    // Try to open a file that does not exist in "read" mode.
    pFile = fopen("nonexistent_file.txt", "r");
    
    // It's crucial to check the return value.
    if (pFile == NULL) {
        // If fopen() failed, print an error message.
        perror("Error opening file");
        return 1; // Exit the program with an error code.
    }
    
    // ... code to work with the file would go here ...
    
    fclose(pFile);

    return 0;
}`,
    },
    'pointers-memory': {
        title: 'Pointers & Memory',
        explanation: [{
            subheading: 'Memory Address',
            content: [
              { type: 'paragraph', value: 'Every variable in your program is stored at a specific location in the computer\'s memory. This location is known as its <code>memory address</code>. A <code>pointer</code> is a special kind of variable that doesn\'t store a normal value like a number; instead, it stores a memory address. It "points" to where another variable lives.' }
            ]
        },{
            subheading: 'Address-of Operator',
            content: [
              { type: 'paragraph', value: 'To get the memory address of a variable, you use the "address-of" operator, which is an ampersand (<code>&</code>). To declare a pointer variable, you use an asterisk (<code>*</code>). For example, <code>int *p_number;</code> declares a pointer that is designed to store the address of an integer.' }
            ]
        },{
            subheading: 'Dereferencing',
            content: [
              { type: 'paragraph', value: 'To get the value that a pointer is pointing to, you use the asterisk again. This is called "dereferencing" the pointer. Pointers are a very powerful but advanced feature, essential for many complex tasks in C.' }
            ]
        }],
        example: `#include <stdio.h>

int main() {
    int age = 30;
    // Declare a pointer 'p_age' and assign it the memory address of 'age'.
    int *p_age = &age;

    printf("The value of the 'age' variable is: %d\\n", age);
    printf("The memory address where 'age' is stored is: %p\\n", &age);
    printf("The value of the 'p_age' pointer is: %p\\n", p_age);
    
    // Dereference the pointer to get the value it points to.
    printf("The value at the address pointed to by p_age is: %d\\n", *p_age);
    
    return 0;
}`
    },
    'object-oriented-programming': {
      title: 'Object-Oriented Concepts in C',
      explanation: [{
          subheading: 'Procedural Language',
          content: [
            { type: 'paragraph', value: 'C is primarily a <code>procedural</code> language, which means it focuses on procedures or functions. It does not have built-in support for classes and objects like C++ or Python. However, it provides a feature called a <code>struct</code> (structure) that allows us to simulate some object-oriented principles.' }
          ]
      },{
          subheading: 'Structs',
          content: [
            { type: 'paragraph', value: 'A <code>struct</code> lets you group different variables together into a single, custom data type. This is similar to defining the data members (or attributes) of a class. For example, you could create a <code>Car</code> struct that bundles together an integer for its year and another for its mileage.' }
          ]
      },{
          subheading: 'Simulating Methods',
          content: [
            { type: 'paragraph', value: 'To simulate methods (the behaviors of an object), you can create functions that accept a pointer to your struct as an argument. These functions can then operate on the data within that specific struct instance, mimicking the behavior of an object\'s method.' }
          ]
      }],
      example: `#include <stdio.h>

// Define a new data type called 'Car' using a struct.
typedef struct {
    int year;
    int mileage;
} Car;

// This function acts like a "method" for our Car type.
// It takes a pointer to a specific Car instance so it can modify it.
void drive(Car *c, int miles) {
    // The -> operator is used to access members of a struct through a pointer.
    c->mileage += miles;
}

int main() {
    // Create an "instance" of our Car type.
    Car my_car = {2021, 15000};

    printf("Initial mileage: %d\\n", my_car.mileage);
    
    // Call the function, passing the address of our instance.
    drive(&my_car, 250);
    
    printf("Mileage after driving: %d\\n", my_car.mileage);
    
    return 0;
}`
    },
    'file-io': {
      title: 'File I/O',
      explanation: [{
          subheading: 'File I/O',
          content: [
            { type: 'paragraph', value: 'So far, all our data disappears when the program ends. To store information permanently, we need to save it to a <code>file</code>. File I/O (Input/Output) in C allows your program to read from and write to files on your computer.' }
          ]
      },{
          subheading: 'FILE Pointer',
          content: [
            { type: 'paragraph', value: 'The process involves using a special type of pointer called a <code>FILE</code> pointer. Think of it as a bookmark that keeps track of which file you\'re working with.' }
          ]
      },{
          subheading: 'File Operations',
          content: [
            { type: 'paragraph', value: '1.  <strong>Open:</strong> You use the <code>fopen()</code> function to open a file. You tell it the file\'s name and the "mode" you want to open it in (e.g., <code>"r"</code> for read, <code>"w"</code> for write). If successful, it returns a <code>FILE</code> pointer.<br>2.  <strong>Read/Write:</strong> Once the file is open, you use functions like <code>fprintf()</code> (to write formatted text to the file) or <code>fscanf()</code> (to read formatted text from it).<br>3.  <strong>Close:</strong> This is very important! When you\'re done, you must use <code>fclose()</code> with the file pointer. This saves all your changes and releases the file.' }
          ]
      }],
      example: `#include <stdio.h>

int main() {
    // Declare a file pointer.
    FILE *pFile;

    // 1. Open a file named "example.txt" in "write" mode.
    pFile = fopen("example.txt", "w");
    
    // Always check if the file was opened successfully.
    if (pFile != NULL) {
        // 2. Write to the file.
        fprintf(pFile, "Hello from C!\\nThis is the second line.\\n");
        // 3. Close the file.
        fclose(pFile);
        printf("Wrote to file successfully.\\n");
    } else {
        printf("Error: Could not open file for writing!\\n");
        return 1; // Indicate an error occurred.
    }

    return 0;
}`
    },
    'data-structures': {
      title: 'Data Structures (Structs)',
      explanation: [{
          subheading: 'Data Structures',
          content: [
            { type: 'paragraph', value: 'A <code>data structure</code> is a way of organizing and storing data so that it can be accessed and used efficiently. You\'ve already used a basic data structure: the array. A more versatile tool in C for creating custom data structures is the <code>struct</code>.' }
          ]
      },{
          subheading: 'Structs',
          content: [
            { type: 'paragraph', value: 'A <code>struct</code> (or structure) lets you group multiple related variables, which can even be of different types, into a single, logical unit. Imagine you want to store information about a student. A student has a name (a character array), an ID (an integer), and a GPA (a float). Instead of tracking three separate variables, you can create a single <code>Student</code> struct that holds all three pieces of information together. This makes your code much cleaner and more organized.' }
          ]
      }],
      example: `#include <stdio.h>
#include <string.h>

// Define the blueprint for a Student data structure.
struct Student {
    char name[50];
    int studentID;
    float gpa;
};

int main() {
    // Create a variable (an "instance") of our new Student type.
    struct Student student1;

    // Assign values to the member variables using the dot (.) operator.
    strcpy(student1.name, "John Doe");
    student1.studentID = 12345;
    student1.gpa = 3.8;

    // Access the members to print them.
    printf("Student Name: %s\\n", student1.name);
    printf("Student ID: %d\\n", student1.studentID);
    printf("Student GPA: %.2f\\n", student1.gpa);

    return 0;
}`
    },
    'modules-libraries': {
      title: 'Modules & Libraries',
      explanation: [
        {
          subheading: 'Header Files',
          content: [
            { type: 'paragraph', value: 'In C, code is organized into <code>.c</code> (source) files and <code>.h</code> (header) files. A header file typically contains function declarations, type definitions, and macros that you want to share across multiple source files.' },
          ]
        },
        {
          subheading: 'Using `#include`',
          content: [
            { type: 'paragraph', value: 'You use the <code>#include</code> preprocessor directive to use code from a library. There are two forms: <ul><li><code>#include &lt;stdio.h&gt;</code>: Using angle brackets tells the compiler to look for the file in the standard system directories. This is for standard libraries.</li><li><code>#include "my_math.h"</code>: Using double quotes tells the compiler to look for the file in the current project directory first. This is for your own custom header files.</li></ul>' },
            { type: 'paragraph', value: 'This system allows you to create reusable libraries of code. For example, you could create a `my_math.c` with function definitions and a `my_math.h` with their declarations, then include the header in any other file that needs those math functions.' }
          ]
        }
      ],
      example: `// --- In a file named my_functions.h ---
// This is a "header guard" to prevent the file from being included multiple times.
#ifndef MY_FUNCTIONS_H
#define MY_FUNCTIONS_H

// Function declaration (or prototype)
void say_goodbye(void);

#endif

// --- In a file named my_functions.c ---
#include <stdio.h>
#include "my_functions.h" // Include its own header

// Function definition
void say_goodbye(void) {
    printf("Goodbye!\\n");
}

// --- In a file named main.c ---
#include <stdio.h>
#include "my_functions.h" // Include our custom header

int main() {
    say_goodbye(); // We can use the function defined in another file
    return 0;
}`,
    },
    'algorithms': {
        title: 'Algorithms (Sorting)',
        explanation: [{
            subheading: 'Algorithms',
            content: [
              { type: 'paragraph', value: 'An <code>algorithm</code> is a well-defined, step-by-step procedure for solving a problem. You use algorithms all the time in daily life, like following a recipe to cook. In computer science, we design algorithms to perform tasks like searching for data or sorting it into a specific order.' }
            ]
        },{
            subheading: 'Bubble Sort',
            content: [
              { type: 'paragraph', value: 'A classic sorting algorithm that\'s great for beginners is <code>Bubble Sort</code>. While it\'s not the most efficient for large lists, its logic is straightforward. It repeatedly steps through the list, compares each pair of adjacent items, and swaps them if they are in the wrong order. This process is repeated until the list is fully sorted. It\'s called "Bubble Sort" because the smaller or larger elements "bubble" up to their correct position in the list.' }
            ]
        }],
        example: `#include <stdio.h>

// A helper function to swap the values of two integers.
void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

// The Bubble Sort algorithm function.
void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            // If the element is greater than the next one, swap them.
            if (arr[j] > arr[j + 1]) {
                swap(&arr[j], &arr[j + 1]);
            }
        }
    }
}

int main() {
    int arr[] = {64, 34, 25, 12, 22, 11, 90};
    int n = sizeof(arr) / sizeof(arr[0]);
    
    bubbleSort(arr, n);
    
    printf("Sorted array: ");
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\\n");
    
    return 0;
}`
    },
    'concurrency': {
        title: 'Concurrency',
        explanation: [{
            subheading: 'Concurrency',
            content: [
              { type: 'paragraph', value: 'Normally, your program executes instructions one after another in a single sequence. But modern computers have multiple processor cores, allowing them to do many things at once. <code>Concurrency</code> is the concept of having multiple tasks running in overlapping time periods.' }
            ]
        },{
            subheading: 'Threads',
            content: [
              { type: 'paragraph', value: 'In C, this is often achieved using <code>threads</code>. A thread is like a lightweight, mini-program that runs within your main program. Each thread can execute a different function simultaneously. The operating system manages these threads, switching between them rapidly to give the illusion they are running in parallel.' }
            ]
        },{
            subheading: 'Synchronization',
            content: [
              { type: 'paragraph', value: 'This is an advanced topic because when you have multiple threads accessing the same memory (e.g., the same variable), you must be very careful to prevent them from interfering with each other. This often requires using synchronization tools like mutexes.' }
            ]
        }],
        example: `#include <stdio.h>
#include <pthread.h> // You may need to link with -lpthread when compiling

// This is the function that our new thread will execute.
void *thread_function(void *arg) {
    printf("This message is printed from the new thread.\\n");
    return NULL;
}

int main() {
    // Declare a variable to hold our thread's ID.
    pthread_t my_thread;

    printf("Main program: creating a new thread.\\n");

    // Create a new thread that starts execution in 'thread_function'.
    pthread_create(&my_thread, NULL, thread_function, NULL);

    // Wait for the new thread to finish before the main program exits.
    pthread_join(my_thread, NULL);

    printf("Main program: the new thread has finished.\\n");
    return 0;
}`
    },
    'networking': {
        title: 'Networking (Sockets)',
        explanation: [{
            subheading: 'Networking',
            content: [
              { type: 'paragraph', value: 'Networking allows your program to communicate with other programs over a network, like the internet. This is how web browsers talk to web servers, or how chat applications send messages.' }
            ]
        },{
            subheading: 'Sockets',
            content: [
              { type: 'paragraph', value: 'The fundamental building block for network communication in C is the <code>socket</code>. A socket is an endpoint for communication that you can create in your program. Think of it like a telephone jack on the wall. Your program can "plug into" this socket to send or receive data.' }
            ]
        },{
            subheading: 'Socket Programming',
            content: [
              { type: 'paragraph', value: 'Socket programming is a very low-level and complex topic. It involves creating a socket, connecting it to a specific IP address and port number of a server, and then sending and receiving raw bytes of data. While powerful, it requires careful management of many details.' }
            ]
        }],
        example: `// NOTE: This is a simplified client example and requires a server to connect to.
// It may not compile without specific socket libraries depending on the OS.
#include <stdio.h>
#include <string.h>
#include <unistd.h>
#include <sys/socket.h>
#include <arpa/inet.h>
#define PORT 8080

int main() {
    int sock = 0;
    struct sockaddr_in serv_addr;
    const char *hello = "Hello from client";
    
    // 1. Create the socket
    if ((sock = socket(AF_INET, SOCK_STREAM, 0)) < 0) {
        printf("\\n Socket creation error \\n");
        return -1;
    }

    serv_addr.sin_family = AF_INET;
    serv_addr.sin_port = htons(PORT);
    
    // 2. Specify the server address to connect to (localhost)
    if(inet_pton(AF_INET, "127.0.0.1", &serv_addr.sin_addr)<=0) {
        printf("\\nInvalid address\\n");
        return -1;
    }

    // 3. Connect to the server
    if (connect(sock, (struct sockaddr *)&serv_addr, sizeof(serv_addr)) < 0) {
        printf("\\nConnection Failed \\n");
        return -1;
    }

    // 4. Send a message
    send(sock , hello , strlen(hello) , 0 );
    printf("Hello message sent\\n");
    close(sock);
    return 0;
}`
    },
    'advanced-language-features': {
        title: 'Advanced Features (Macros)',
        explanation: [{
            subheading: 'Preprocessor',
            content: [
              { type: 'paragraph', value: 'The C <code>preprocessor</code> is a program that runs before the actual compiler. It scans your code for special directives that start with a \'#\' symbol. One of its most common features is the <code>macro</code>, created with <code>#define</code>.' }
            ]
        },{
            subheading: 'Macros',
            content: [
              { type: 'paragraph', value: 'A macro is essentially a find-and-replace rule. You can define a name to represent a constant value. For example, <code>#define PI 3.14159</code>. Every time the preprocessor sees <code>PI</code> in your code, it will replace it with <code>3.14159</code> before the compiler even sees it.' }
            ]
        },{
            subheading: 'Function-like Macros',
            content: [
              { type: 'paragraph', value: 'You can also create function-like macros that take arguments. This can be a way to create very short, fast operations. However, they must be used with care, because it\'s a simple text replacement. If you\'re not careful with parentheses, you can get unexpected results from the order of operations.' }
            ]
        }],
        example: `#include <stdio.h>

// A macro to define a constant value for PI.
#define PI 3.14159

// A function-like macro to calculate the square of a number.
// The extra parentheses around 'x' are very important for safety!
#define SQUARE(x) ((x) * (x))

int main() {
    int radius = 5;
    double area = PI * SQUARE(radius);
    printf("Area of circle with radius %d is %.2f\\n", radius, area);

    // This shows why the extra parentheses matter:
    // SQUARE(2+3) expands to ((2+3) * (2+3)), correctly calculating 5*5=25.
    // If we had written it as just x*x, it would have expanded to 2+3*2+3 = 11, which is wrong!
    int result = SQUARE(2 + 3);
    printf("Result of SQUARE(2+3) is %d\\n", result);

    return 0;
}`
    },
    'metaprogramming': {
      title: 'Metaprogramming (The Preprocessor)',
      explanation: [
        {
          subheading: 'What is Metaprogramming?',
          content: [
            { type: 'paragraph', value: '<code>Metaprogramming</code> is the idea of writing code that writes or manipulates other code. In C, this is done almost exclusively through the <strong>C Preprocessor</strong>.' },
          ]
        },
        {
          subheading: 'Preprocessor Directives',
          content: [
            { type: 'paragraph', value: 'The preprocessor runs before the main compiler. It scans the source code for lines beginning with <code>#</code> and acts on them. You\'ve already seen <code>#include</code> and <code>#define</code>. A more advanced feature is <strong>conditional compilation</strong>.' },
            { type: 'paragraph', value: 'Using directives like <code>#if</code>, <code>#ifdef</code> (if defined), and <code>#endif</code>, you can tell the preprocessor to include or exclude entire blocks of code from the final program. This is often used to write code that can be compiled differently for different operating systems or for a "debug" version versus a "release" version.' }
          ]
        }
      ],
      example: `#include <stdio.h>

// Define a macro for debugging. You can comment this out to disable debug messages.
#define DEBUG_MODE

int main() {
    printf("This message always prints.\\n");

// The code inside this block will only be included in the final program
// if the DEBUG_MODE macro is defined.
#ifdef DEBUG_MODE
    printf("This is a debug message.\\n");
#endif

    return 0;
}`,
    },
  },
  python: {
    'hello-world': {
      title: 'Hello, World!',
      explanation: [{
          subheading: 'Printing in Python',
          content: [
            { type: 'paragraph', value: 'In Python, printing "Hello, World!" to the screen is famously straightforward. You use the built-in <code>print()</code> function.' }
          ]
      },{
          subheading: 'Functions and Strings',
          content: [
            { type: 'paragraph', value: 'A <code>function</code> is a named block of code that performs a specific task. <code>print()</code> is a function provided by Python whose job is to display things on the console. The text you want to display, called a <code>string</code>, is placed inside the parentheses. In Python, you can enclose strings in either single quotes (<code>\'\'</code>) or double quotes (<code>""</code>). Python is designed to be readable and simple, which is why this common first step is so easy.' }
          ]
      }],
      example: `# This is a comment in Python. The computer ignores it.
print("Hello, World!")`,
    },
    'variables-data-types': {
      title: 'Variables & Data Types',
      explanation: [{
          subheading: 'Variables',
          content: [
            { type: 'paragraph', value: 'A <code>variable</code> is a name you give to a piece of data you want to store and use later. Think of it as a label you stick on a value. To create one in Python, you just pick a name and use the equals sign (<code>=</code>) to assign it a value.' }
          ]
      },{
          subheading: 'Dynamic Typing',
          content: [
            { type: 'paragraph', value: 'Python is <code>dynamically typed</code>, which is a fancy way of saying you don\'t have to tell Python what kind of data you\'re storing. It figures it out automatically. For example, if you write <code>age = 30</code>, Python knows \'age\' holds an integer.' }
          ]
      },{
          subheading: 'Common Data Types',
          content: [
            { type: 'paragraph', value: 'The most common <code>data types</code> are: <ul><li><code>str</code>: For text, like "Alice".</li><li><code>int</code>: For whole numbers, like 30.</li><li><code>float</code>: For decimal numbers, like 19.99.</li><li><code>bool</code>: For representing only <code>True</code> or <code>False</code>.</li></ul>' }
          ]
      }],
      example: `name = "Alice"
age = 30
is_student = True

print(f"Name: {name}")
print(f"Age: {age}")
print(f"Is a student? {is_student}")`,
    },
     'operators': {
        title: 'Operators',
        explanation: [{
            subheading: 'Operators',
            content: [
              { type: 'paragraph', value: '<code>Operators</code> are special symbols that perform operations on values and variables.' }
            ]
        },{
            subheading: 'Arithmetic Operators',
            content: [
              { type: 'paragraph', value: '<code>Arithmetic Operators</code> perform standard math calculations: <code>+</code> (add), <code>-</code> (subtract), <code>*</code> (multiply), <code>/</code> (divide), and <code>**</code> (exponent, or "to the power of"). The <code>%</code> (modulus) operator gives you the remainder of a division.' }
            ]
        },{
            subheading: 'Comparison and Logical Operators',
            content: [
              { type: 'paragraph', value: '<code>Comparison Operators</code> compare two values and give you a Boolean (<code>True</code> or <code>False</code>) result. They include <code>==</code> (equal to), <code>!=</code> (not equal to), <code>&gt;</code> (greater than), and <code>&lt;</code> (less than).<br><code>Logical Operators</code> combine Boolean values. The main ones are <code>and</code> (returns <code>True</code> only if both sides are true), <code>or</code> (returns <code>True</code> if at least one side is true), and <code>not</code> (flips <code>True</code> to <code>False</code> and <code>False</code> to <code>True</code>).' }
            ]
        }],
        example: `a = 10
b = 3

# Arithmetic
print(f"a + b = {a + b}")
print(f"a ** b = {a ** b}") # 10 to the power of 3

# Comparison
print(f"Is a > b? {a > b}")

# Logical
is_sunny = True
is_warm = False
print(f"Beach day? {is_sunny and is_warm}")`
    },
    'conditional-statements': {
        title: 'Conditional Statements',
        explanation: [{
            subheading: 'Conditional Statements',
            content: [
              { type: 'paragraph', value: '<code>Conditional statements</code> allow your program to make decisions. They let you run specific blocks of code only if a certain condition is true. In Python, this is done with <code>if</code>, <code>elif</code> (short for "else if"), and <code>else</code>.' }
            ]
        },{
            subheading: 'If, Elif, Else',
            content: [
              { type: 'paragraph', value: 'The program checks the condition next to <code>if</code>. If it\'s <code>True</code>, the indented code block below it is executed, and the rest of the <code>elif</code>/<code>else</code> blocks are skipped. If it\'s <code>False</code>, it moves down to the first <code>elif</code> and checks its condition. The <code>else</code> block at the end is a default; its code runs only if all the conditions above it were <code>False</code>.' }
            ]
        },{
            subheading: 'Indentation',
            content: [
              { type: 'paragraph', value: '<strong>Indentation is very important in Python!</strong> The spaces at the beginning of the line tell Python which code belongs to the <code>if</code>, <code>elif</code>, or <code>else</code> block.' }
            ]
        }],
        example: `age = 19

if age < 13:
    print("You are a child.")
elif age < 20:
    print("You are a teenager.")
else:
    print("You are an adult.")`
    },
    'user-input': {
      title: 'User Input',
      explanation: [
        {
          subheading: 'Getting User Input',
          content: [
            { type: 'paragraph', value: 'To make a program interactive, you need to get input from the user. Python makes this very easy with the built-in <code>input()</code> function.' },
          ]
        },
        {
          subheading: 'The `input()` Function',
          content: [
            { type: 'paragraph', value: 'When you call <code>input()</code>, the program pauses and waits for the user to type something and press Enter. You can provide a string inside the parentheses, which will be displayed as a prompt to the user.' },
            { type: 'paragraph', value: '<strong>Important:</strong> The <code>input()</code> function always returns the user\'s input as a <code>string</code>. If you need to treat the input as a number, you must convert it using a function like <code>int()</code>.' }
          ]
        }
      ],
      example: `name = input("What is your name? ")
print(f"Hello, {name}!")

age_str = input("How old are you? ")
# Convert the string input to an integer
age_num = int(age_str)

print(f"You will be {age_num + 1} on your next birthday.")`,
    },
    'loops': {
        title: 'Loops',
        explanation: [{
            subheading: 'Loops',
            content: [
              { type: 'paragraph', value: 'A <code>loop</code> is a way to repeat a block of code multiple times.' }
            ]
        },{
            subheading: 'For Loops',
            content: [
              { type: 'paragraph', value: 'The <code>for</code> loop in Python is the most common. It\'s used for iterating over a sequence, which can be a list of items, a string of characters, or a range of numbers. For each item in the sequence, it runs the indented code block.' }
            ]
        },{
            subheading: 'While Loops',
            content: [
              { type: 'paragraph', value: 'The <code>while</code> loop is used to repeat a block of code as long as a certain condition is <code>True</code>. The loop will keep running until the condition becomes <code>False</code>. It\'s important to make sure that something inside the loop eventually changes the condition, otherwise you\'ll create an infinite loop!' }
            ]
        }],
        example: `# 'for' loop over a list
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)

print("-" * 10)

# 'while' loop
count = 0
while count < 3:
    print(f"Count is {count}")
    count = count + 1 # Increment the count to eventually end the loop`
    },
    'functions': {
        title: 'Functions',
        explanation: [{
            subheading: 'Functions',
            content: [
              { type: 'paragraph', value: 'A <code>function</code> is a reusable block of code that performs a specific task. You give it a name, and you can "call" it whenever you need it, which saves you from writing the same code over and over again.' }
            ]
        },{
            subheading: 'Defining a Function',
            content: [
              { type: 'paragraph', value: 'You define a function using the <code>def</code> keyword. A function can accept input values, called <code>parameters</code> (or arguments), which you list inside the parentheses. It can also produce an output value using the <code>return</code> keyword. When a function returns a value, you can store that result in a variable.' }
            ]
        }],
        example: `# Define a function named 'greet' that accepts one parameter, 'name'
def greet(name):
    """This is a docstring. It explains what the function does."""
    return f"Hello, {name}!"

# Call the function with the argument "Alice" and store the result
message = greet("Alice")
print(message)

# Call it again with a different argument
message_bob = greet("Bob")
print(message_bob)`
    },
    'arrays-lists': {
        title: 'Lists',
        explanation: [{
            subheading: 'Lists',
            content: [
              { type: 'paragraph', value: 'The most common way to store a collection of items in Python is by using a <code>list</code>. A list is an ordered, changeable collection of items. This means you can add, remove, and change items after the list has been created. Lists are written with square brackets <code>[]</code>, with items separated by commas.' }
            ]
        },{
            subheading: 'Indexing',
            content: [
              { type: 'paragraph', value: 'The items in a list are <code>indexed</code>, meaning they have a position number. The first item is at index <code>0</code>, the second at index <code>1</code>, and so on. You can access an item by using its index in square brackets.' }
            ]
        }],
        example: `# Create a list of strings
my_list = ["apple", "banana", "cherry"]

# Access the first item (at index 0)
print(f"First item: {my_list[0]}")

# Change an item
my_list[1] = "blueberry"
print(f"Modified list: {my_list}")

# Add an item to the end of the list
my_list.append("orange")
print(f"Appended list: {my_list}")`
    },
    'strings': {
        title: 'Strings',
        explanation: [{
            subheading: 'Strings',
            content: [
              { type: 'paragraph', value: 'A <code>string</code> is a sequence of characters, used to represent text. In Python, strings are <code>immutable</code>, which means they cannot be changed after they are created. Any "change," like converting to uppercase, actually creates a brand new string.' }
            ]
        },{
            subheading: 'String Methods',
            content: [
              { type: 'paragraph', value: 'Python has many built-in <code>methods</code> (functions that belong to an object) that you can use on strings. For example, <code>.upper()</code> creates an all-uppercase version, <code>.replace()</code> creates a new string with substitutions, and <code>len()</code> (a general function, not a method) can tell you how many characters are in a string.' }
            ]
        }],
        example: `my_string = "Hello, Python!"

# Get the length of the string
print(f"Length: {len(my_string)}")

# Create a new, uppercase version
print(f"Uppercase: {my_string.upper()}")

# Create a new string with a replacement
new_string = my_string.replace("Python", "World")
print(f"Replaced: {new_string}")

# "Slicing" to get a part of the string (from index 7 up to, but not including, 13)
print(f"Slice: {my_string[7:13]}")`
    },
    'error-handling': {
      title: 'Error Handling',
      explanation: [
        {
          subheading: 'Handling Exceptions',
          content: [
            { type: 'paragraph', value: 'When an error occurs during the execution of a Python program, it\'s called an <code>exception</code>. If an exception is not handled, the program will crash. Python provides a clean way to handle these potential errors using a <code>try...except</code> block.' },
          ]
        },
        {
          subheading: '`try...except` Block',
          content: [
            { type: 'paragraph', value: 'You place the code that might cause an error inside the <code>try</code> block. If an error occurs, the rest of the `try` block is skipped, and the code inside the corresponding <code>except</code> block is executed. This allows your program to recover gracefully instead of crashing.' },
            { type: 'paragraph', value: 'You can specify the type of error to catch, like <code>ValueError</code>, which happens if you try to convert a non-numeric string to an integer. This is a fundamental concept for writing robust and reliable programs.' }
          ]
        }
      ],
      example: `try:
    age_str = input("Enter your age: ")
    age_num = int(age_str)
    print(f"You are {age_num} years old.")
# This block only runs if a ValueError occurs
except ValueError:
    print("Invalid input. Please enter a number.")
    
print("Program continues after the try...except block.")`,
    },
    'pointers-memory': {
        title: 'Pointers & Memory (Variables as References)',
        explanation: [{
            subheading: 'Memory Management',
            content: [
              { type: 'paragraph', value: 'Python manages memory for you automatically, so you don\'t use pointers like you do in C. Instead, Python variables work as <code>references</code>, or labels pointing to objects in memory.' }
            ]
        },{
            subheading: 'References',
            content: [
              { type: 'paragraph', value: 'When you write <code>a = [1, 2, 3]</code>, you create a list object, and the variable \'a\' becomes a reference to it. If you then write <code>b = a</code>, you are <strong>not</strong> making a copy of the list. You are creating a second reference, \'b\', that points to the <em>exact same</em> list object.' }
            ]
        },{
            subheading: 'Mutable vs Immutable',
            content: [
              { type: 'paragraph', value: 'This is important for <code>mutable</code> objects (like lists), because if you change the list using \'b\' (e.g., <code>b.append(4)</code>), you will see that change when you look at \'a\'. <code>Immutable</code> objects (like numbers and strings) don\'t have this issue, because any "change" actually creates a new object with a new reference.' }
            ]
        }],
        example: `# Mutable object (list)
list_a = [1, 2, 3]
list_b = list_a  # Both variables refer to the SAME list object

# Modify the object through the second reference
list_b.append(4)

print(f"List A: {list_a}") # The change is visible here too!
print(f"List B: {list_b}")
print(f"ID of A: {id(list_a)}, ID of B: {id(list_b)}") # They have the same ID

# Immutable object (integer)
num_a = 10
num_b = num_a # Both refer to the object '10'

# This does NOT change the original '10'. It makes 'num_b' refer to a new object '20'.
num_b = 20

print(f"Num A: {num_a}") # Unchanged
print(f"Num B: {num_b}")
print(f"ID of A: {id(num_a)}, ID of B: {id(num_b)}") # They now have different IDs`
    },
    'object-oriented-programming': {
        title: 'Object-Oriented Programming (Classes)',
        explanation: [{
            subheading: 'Object-Oriented Programming',
            content: [
              { type: 'paragraph', value: '<code>Object-Oriented Programming</code> (OOP) is a way of modeling real-world things in your code. In Python, you can define your own custom object types using a <code>class</code>. A class is like a blueprint for creating objects.' }
            ]
        },{
            subheading: 'Classes',
            content: [
              { type: 'paragraph', value: 'For example, you could create a <code>Dog</code> class. The blueprint would define the data that every dog has (its <code>attributes</code>, like \'name\' and \'age\') and the things every dog can do (its <code>methods</code>, like \'bark()\').' }
            ]
        },{
            subheading: 'Constructor',
            content: [
              { type: 'paragraph', value: 'The <code>__init__()</code> method is a special method called the <code>constructor</code>. It runs automatically when you create a new object from the class. The <code>self</code> parameter refers to the specific object instance being created, allowing you to set its unique attributes.' }
            ]
        }],
        example: `class Dog:
    # The constructor method
    def __init__(self, name, age):
        # Set the attributes for this specific dog instance
        self.name = name
        self.age = age

    # A method
    def bark(self):
        return "Woof!"

# Create an object (an "instance") from the Dog class blueprint
my_dog = Dog("Buddy", 3)

# Access the object's attributes and call its methods
print(f"My dog's name is {my_dog.name}.")
print(f"He is {my_dog.age} years old.")
print(f"He says: {my_dog.bark()}")`
    },
    'file-io': {
        title: 'File I/O',
        explanation: [{
            subheading: 'File I/O',
            content: [
              { type: 'paragraph', value: 'To save data permanently, you need to write it to a file. Python makes this easy. The recommended way to work with files is using a <code>with</code> statement. This is great because it automatically closes the file for you when you\'re done, even if errors happen.' }
            ]
        },{
            subheading: 'File Modes',
            content: [
              { type: 'paragraph', value: 'You use the <code>open()</code> function, giving it the filename and a "mode". The most common modes are: <ul><li><code>\'r\'</code> for reading from the file.</li><li><code>\'w\'</code> for writing to the file (be careful, this will erase any existing content!).</li><li><code>\'a\'</code> for appending to the file (adds new content to the end).</li></ul>' }
            ]
        },{
            subheading: 'File Object Methods',
            content: [
              { type: 'paragraph', value: 'Inside the <code>with</code> block, you get a file object that has methods like <code>.read()</code> to get the content, or <code>.write()</code> to put new content into the file.' }
            ]
        }],
        example: `# Writing to a file using the "write" mode ('w')
with open("example.txt", "w") as f:
    f.write("Hello from Python!\\n")
    f.write("This is a new line.\\n")

print("Finished writing to file.")

# Reading from a file using the "read" mode ('r')
with open("example.txt", "r") as f:
    content = f.read()
    print("Content read from file:")
    print(content)`
    },
    'data-structures': {
        title: 'Data Structures (Dictionaries)',
        explanation: [{
            subheading: 'Dictionaries',
            content: [
              { type: 'paragraph', value: 'Besides lists, Python\'s most important built-in data structure is the <code>dictionary</code> (<code>dict</code>). A dictionary is an unordered collection of <code>key-value pairs</code>. Think of it like a real dictionary: you look up a word (the key) to find its definition (the value).' }
            ]
        },{
            subheading: 'Key-Value Pairs',
            content: [
              { type: 'paragraph', value: 'Dictionaries are created with curly braces <code>{}</code>. Each item consists of a unique key, a colon, and a value. They are incredibly useful for storing related pieces of information, like a user\'s profile. You can easily access, add, or change a value by using its key in square brackets.' }
            ]
        }],
        example: `# Creating a dictionary
student = {
    "name": "Alice",
    "student_id": 12345,
    "gpa": 3.9
}

# Accessing a value using its key
print(f"Student's name: {student['name']}")

# Adding a new key-value pair
student["major"] = "Computer Science"

# Printing the whole dictionary
print(student)`
    },
    'modules-libraries': {
      title: 'Modules & Libraries',
      explanation: [
        {
          subheading: 'What are Modules?',
          content: [
            { type: 'paragraph', value: 'A <code>module</code> is simply a file containing Python code. As your programs grow, it becomes useful to split your code into multiple files for better organization. You can then use the <code>import</code> statement to access the functions and classes defined in one module from another.' },
          ]
        },
        {
          subheading: 'Using the Standard Library',
          content: [
            { type: 'paragraph', value: 'Python comes with a huge "standard library" full of modules that provide tools for common tasks. For example, the <code>math</code> module gives you access to advanced mathematical functions, and the <code>random</code> module lets you generate random numbers.' },
            { type: 'paragraph', value: 'Importing modules is a fundamental part of writing any non-trivial Python program, allowing you to build on the work of others without reinventing the wheel.' }
          ]
        }
      ],
      example: `# Import the 'random' module from the standard library
import random

# Use a function from the 'random' module
random_number = random.randint(1, 10)
print(f"A random number between 1 and 10 is: {random_number}")

# You can also import just a specific function from a module
from math import sqrt

print(f"The square root of 16 is: {sqrt(16)}")`,
    },
    'algorithms': {
        title: 'Algorithms (Searching)',
        explanation: [{
            subheading: 'Algorithms',
            content: [
              { type: 'paragraph', value: 'An <code>algorithm</code> is a set of instructions for solving a problem. Searching for a specific item in a collection is a common problem solved by algorithms.' }
            ]
        },{
            subheading: 'Linear Search',
            content: [
              { type: 'paragraph', value: 'The simplest search algorithm is the <code>Linear Search</code>. It works just like you would expect: it starts at the beginning of a list and checks each item, one by one, until it finds the target value. If it finds the item, it returns its position (index). If it gets to the end of the list without finding the item, it indicates that the item wasn\'t found. While simple to understand, it can be slow for very large lists.' }
            ]
        }],
        example: `def linear_search(data_list, target):
    """Searches for a target in a list. Returns the index or None if not found."""
    # Loop through the list with both index and value
    for i, value in enumerate(data_list):
        if value == target:
            return i  # Found it! Return the index.
    return None # Looped through the whole list and didn't find it.

my_list = [10, 20, 80, 30, 60, 50]
target_value = 30

index = linear_search(my_list, target_value)

if index is not None:
    print(f"Found {target_value} at index {index}")
else:
    print(f"{target_value} not found in the list.")`
    },
    'concurrency': {
        title: 'Concurrency (Threading)',
        explanation: [{
            subheading: 'Concurrency',
            content: [
              { type: 'paragraph', value: '<code>Concurrency</code> is about making a program do multiple things at the same time. This is especially useful for tasks that involve waiting, like downloading a file from the internet. While your program is waiting for the download to finish, it could be doing other work, like keeping the user interface responsive.' }
            ]
        },{
            subheading: 'Threads',
            content: [
              { type: 'paragraph', value: 'In Python, a common way to achieve this is with <code>threads</code>. A thread is like a separate worker that can run a function on its own timeline. You can start multiple threads to handle multiple tasks concurrently.' }
            ]
        },{
            subheading: 'Global Interpreter Lock',
            content: [
              { type: 'paragraph', value: 'Due to a feature in standard Python called the Global Interpreter Lock (GIL), threading is best used for I/O-bound tasks (tasks that involve waiting for input/output). For tasks that require heavy calculations on multiple CPU cores at once, Python\'s \'multiprocessing\' module is a better choice.' }
            ]
        }],
        example: `import threading
import time

def task(name, delay):
    print(f"Thread {name}: starting its task.")
    time.sleep(delay) # Simulate a task that takes time, like a download
    print(f"Thread {name}: finishing.")

# Create two thread objects, telling each which function to run
thread1 = threading.Thread(target=task, args=("A", 2))
thread2 = threading.Thread(target=task, args=("B", 1))

# Start the threads. They will now run concurrently.
thread1.start()
thread2.start()

print("Main: All threads have been started and are running in the background.")

# The 'join' method tells the main program to wait here until a thread is finished.
thread1.join()
thread2.join()

print("Main: All threads have finished.")`
    },
    'networking': {
        title: 'Networking (Requests)',
        explanation: [{
            subheading: 'Networking',
            content: [
              { type: 'paragraph', value: 'Networking is how programs communicate over the internet. A very common networking task is making HTTP requests to get information from websites and APIs (Application Programming Interfaces).' }
            ]
        },{
            subheading: 'Requests Library',
            content: [
              { type: 'paragraph', value: 'While Python has built-in libraries for this, the third-party <code>requests</code> library is the standard choice because it\'s so powerful and easy to use. With \'requests\', you can fetch the content of a webpage or get data from an API with a single line of code.' }
            ]
        },{
            subheading: 'Installation',
            content: [
              { type: 'paragraph', value: 'Note: \'requests\' is not part of the standard Python library, so you need to install it first in your environment, usually with the command: <code>pip install requests</code>.' }
            ]
        }],
        example: `# Note: This requires the 'requests' library to be installed.
# pip install requests

import requests

try:
    # Make an HTTP GET request to a public API
    response = requests.get("https://api.publicapis.org/random")

    # This will raise an error if the request was not successful (e.g., 404 Not Found)
    response.raise_for_status()

    # Get the response data, which is in JSON format, and convert it to a Python dictionary
    data = response.json()
    
    # Extract a piece of data from the dictionary
    api_name = data['entries'][0]['API']
    print(f"Successfully fetched data. A random API is: {api_name}")

except requests.exceptions.RequestException as e:
    print(f"An error occurred during the network request: {e}")`
    },
    'advanced-language-features': {
        title: 'Advanced Features (List Comprehensions)',
        explanation: [{
            subheading: 'List Comprehensions',
            content: [
              { type: 'paragraph', value: 'Python has many features that allow you to write powerful code very concisely. One of the most popular is the <code>list comprehension</code>. It\'s a shorter, more readable way to create a new list based on an existing one.' }
            ]
        },{
            subheading: 'Syntax',
            content: [
              { type: 'paragraph', value: 'Instead of writing a \'for\' loop to create a list, you can do it all in one line inside square brackets. The syntax is: <code>[expression for item in iterable]</code>. You can even add an \'if\' condition at the end to filter items. This is often more efficient and is considered more "Pythonic" (the idiomatic way of writing Python code) than a standard loop.' }
            ]
        }],
        example: `# The traditional way to create a list of squares using a for loop
squares_loop = []
for x in range(10): # range(10) gives numbers 0 through 9
    squares_loop.append(x**2)
print(f"Using a loop: {squares_loop}")

# The same task using a list comprehension
squares_comp = [x**2 for x in range(10)]
print(f"Using a comprehension: {squares_comp}")

# You can also add a condition to only include squares of even numbers
even_squares = [x**2 for x in range(10) if x % 2 == 0]
print(f"Even squares only: {even_squares}")`
    },
    'metaprogramming': {
      title: 'Metaprogramming (Decorators)',
      explanation: [
        {
          subheading: 'What is Metaprogramming?',
          content: [
            { type: 'paragraph', value: '<code>Metaprogramming</code> is writing code that modifies or creates other code. In Python, one of the most common and elegant metaprogramming tools is the <strong>decorator</strong>.' },
          ]
        },
        {
          subheading: 'Decorators',
          content: [
            { type: 'paragraph', value: 'A decorator is a function that takes another function as an argument, adds some kind of functionality to it, and then returns another function, all without altering the source code of the original function.' },
            { type: 'paragraph', value: 'You use the <code>@</code> syntax to apply a decorator to a function. This is a powerful way to add reusable behavior, like logging, timing, or access control, to multiple functions in a clean, declarative way.' }
          ]
        }
      ],
      example: `# This is a decorator function. It takes a function as an argument.
def my_decorator(func):
    # It defines a new "wrapper" function inside.
    def wrapper():
        print("Something is happening before the function is called.")
        func() # It calls the original function.
        print("Something is happening after the function is called.")
    # It returns the new wrapper function.
    return wrapper

# Apply the decorator to our function using the '@' syntax.
@my_decorator
def say_hello():
    print("Hello!")

# Now when we call say_hello, it's actually the decorated version that runs.
say_hello()`,
    },
  },
  cpp: {
    'hello-world': {
      title: 'Hello, World!',
      explanation: [{
          subheading: 'Hello, World!',
          content: [
            { type: 'paragraph', value: 'C++ is a powerful language that builds upon C. Its "Hello, World!" program uses the C++ standard library\'s stream-based input/output, which you access by including <code>&lt;iostream&gt;</code>.' }
          ]
      },{
          subheading: 'Standard Output Stream',
          content: [
            { type: 'paragraph', value: 'Instead of a function like \'printf\', C++ uses an object called <code>std::cout</code> (character output stream). You use the <code>&lt;&lt;</code> operator, called the stream insertion operator, to send data "into" the stream, which then displays it on the console. <code>std::endl</code> is used to add a newline character and ensure the output is displayed immediately. The <code>std::</code> prefix means that \'cout\' and \'endl\' are part of the standard (<code>std</code>) namespace, which helps organize code.' }
          ]
      }],
      example: `#include <iostream>

int main() {
    std::cout << "Hello, World!" << std::endl;
    return 0;
}`,
    },
    'variables-data-types': {
      title: 'Variables & Data Types',
      explanation: [{
          subheading: 'Statically-Typed',
          content: [
            { type: 'paragraph', value: 'Like in C, C++ is <code>statically-typed</code>, meaning you must declare the data type of a variable when you create it. A variable is a named location in memory for storing data.' }
          ]
      },{
          subheading: 'Data Types',
          content: [
            { type: 'paragraph', value: 'C++ uses the same basic data types as C (<code>int</code> for integers, <code>float</code> for decimals, <code>char</code> for single characters), but adds some new ones. A very important addition is the <code>bool</code> type, which can hold only the values <code>true</code> or <code>false</code>.' }
          ]
      },{
          subheading: 'String Class',
          content: [
            { type: 'paragraph', value: 'Furthermore, the C++ standard library provides a powerful <code>std::string</code> class. This is the modern way to work with text, as it\'s much safer and easier than the character arrays used in C. To use it, you must include the <code>&lt;string&gt;</code> header.' }
          ]
      }],
      example: `#include <iostream>
#include <string>

int main() {
    int age = 25;
    double price = 49.95;    // 'double' is a more precise type for decimals than 'float'
    char grade = 'A';
    bool is_active = true;
    std::string name = "Alice"; // The modern C++ string type

    std::cout << "Name: " << name << std::endl;
    std::cout << "Age: " << age << std::endl;
    std::cout << "Is Active: " << is_active << std::endl; // Prints 1 for true

    return 0;
}`,
    },
     'operators': {
        title: 'Operators',
        explanation: [{
            subheading: 'Operators',
            content: [
              { type: 'paragraph', value: 'C++ uses the same familiar operators as C for arithmetic (<code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>), comparison (<code>==</code>, <code>&gt;</code>, <code>&lt;</code>), and logic (<code>&&</code>, <code>||</code>, <code>!</code>).' }
            ]
        },{
            subheading: 'Operator Overloading',
            content: [
              { type: 'paragraph', value: 'A powerful feature in C++ is <code>operator overloading</code>. This means you can define how standard operators work with your own custom data types (your classes). For example, if you created a \'Vector2D\' class to represent a point in space, you could "overload" the <code>+</code> operator to correctly add two \'Vector2D\' objects together. The <code>&lt;&lt;</code> operator used with <code>std::cout</code> is a great example of an overloaded operator that knows how to handle different data types like integers, strings, and booleans.' }
            ]
        }],
        example: `#include <iostream>

int main() {
    int x = 20, y = 5;

    // Arithmetic
    std::cout << "x / y = " << (x / y) << std::endl;

    // Relational
    std::cout << "Is x == y? " << (x == y) << std::endl; // Prints 0 for false, 1 for true

    // Logical
    bool has_key = true;
    bool door_is_locked = true;
    // We can open the door if we have the key AND the door is NOT locked
    std::cout << "Can open door? " << (has_key && !door_is_locked) << std::endl;

    return 0;
}`
    },
    'conditional-statements': {
        title: 'Conditional Statements',
        explanation: [{
            subheading: 'Conditional Statements',
            content: [
              { type: 'paragraph', value: 'Conditional statements allow your program to execute different code depending on whether a condition is true or false. C++ uses the same <code>if</code>, <code>else if</code>, and <code>else</code> structure as C.' }
            ]
        },{
            subheading: 'If, Else If, Else',
            content: [
              { type: 'paragraph', value: 'The program evaluates the condition inside the <code>if</code> parentheses. If it\'s true, the code in the following curly braces <code>{}</code> is executed. If it\'s false, the program skips to the <code>else if</code> or <code>else</code> block.' }
            ]
        },{
            subheading: 'Switch Statement',
            content: [
              { type: 'paragraph', value: 'C++ also has the <code>switch</code> statement. It\'s useful when you have one variable that you want to compare against a list of specific constant values. It can often be a cleaner alternative to a long chain of \'if-else if\' statements.' }
            ]
        }],
        example: `#include <iostream>

int main() {
    int number = 0;

    if (number > 0) {
        std::cout << "The number is positive." << std::endl;
    } else if (number < 0) {
        std::cout << "The number is negative." << std::endl;
    } else {
        std::cout << "The number is zero." << std::endl;
    }

    return 0;
}`
    },
    'user-input': {
      title: 'User Input',
      explanation: [
        {
          subheading: 'Input Streams',
          content: [
            { type: 'paragraph', value: 'Just as C++ uses <code>std::cout</code> for output, it uses <code>std::cin</code> (character input stream) for getting input from the user. This is part of the <code>&lt;iostream&gt;</code> library.' },
          ]
        },
        {
          subheading: 'Stream Extraction Operator `>>`',
          content: [
            { type: 'paragraph', value: 'You use the stream extraction operator (<code>&gt;&gt;</code>) to get data *from* the input stream and put it into a variable. For example, <code>std::cin &gt;&gt; age;</code> will wait for the user to type something, attempt to interpret it as the same data type as the `age` variable, and store it there.' },
            { type: 'paragraph', value: 'This approach is type-safe and generally easier to use than C\'s `scanf`.' }
          ]
        }
      ],
      example: `#include <iostream>
#include <string>

int main() {
    int age;
    std::string name;

    std::cout << "Please enter your name: ";
    // std::cin stops reading at whitespace, so this is good for a single word.
    std::cin >> name;
    
    std::cout << "Please enter your age: ";
    std::cin >> age;
    
    std::cout << "Hello, " << name << "! You are " << age << " years old." << std::endl;

    return 0;
}`,
    },
    'loops': {
        title: 'Loops',
        explanation: [{
            subheading: 'Loops',
            content: [
              { type: 'paragraph', value: 'A <code>loop</code> is used to repeat a block of code. C++ has the same <code>for</code>, <code>while</code>, and <code>do-while</code> loops that exist in C.' }
            ]
        },{
            subheading: 'Range-Based For Loop',
            content: [
              { type: 'paragraph', value: 'Modern C++ also introduced a significant improvement: the <code>range-based for loop</code>. This loop provides a much cleaner and safer way to iterate over every element in a collection (like a vector, an array, or a string). You don\'t have to manage a counter variable or worry about going past the end of the collection, which helps prevent common bugs. You simply declare a variable that will hold each element in turn.' }
            ]
        }],
        example: `#include <iostream>
#include <vector>
#include <string>

int main() {
    // A traditional for loop that uses a counter
    for (int i = 0; i < 3; ++i) {
        std::cout << "i = " << i << std::endl;
    }

    std::cout << "---" << std::endl;

    // A modern, range-based for loop
    std::vector<std::string> names = {"Alice", "Bob", "Charlie"};
    // For each 'name' in the 'names' vector...
    for (const std::string &name : names) {
        std::cout << "Hello, " << name << std::endl;
    }

    return 0;
}`
    },
    'functions': {
        title: 'Functions',
        explanation: [{
            subheading: 'Functions',
            content: [
              { type: 'paragraph', value: 'A <code>function</code> is a named, reusable block of code. Using functions helps you break down large problems into smaller, manageable pieces.' }
            ]
        },{
            subheading: 'Function Overloading',
            content: [
              { type: 'paragraph', value: 'C++ enhances C\'s functions with several powerful features. One of the most important is <code>function overloading</code>. This allows you to define multiple functions with the same name, as long as they have different parameter lists (either a different number of parameters or different types). The compiler is smart enough to figure out which version to call based on the arguments you provide. This can make your code more intuitive to use.' }
            ]
        }],
        example: `#include <iostream>

// An overloaded function 'add'. This one works with integers.
int add(int a, int b) {
    std::cout << "Using integer version: ";
    return a + b;
}

// This is also named 'add', but it works with doubles.
double add(double a, double b) {
    std::cout << "Using double version: ";
    return a + b;
}

int main() {
    std::cout << add(3, 4) << std::endl;
    std::cout << add(3.5, 4.2) << std::endl;
    return 0;
}`
    },
    'arrays-lists': {
        title: 'Arrays and Vectors',
        explanation: [{
            subheading: 'Arrays and Vectors',
            content: [
              { type: 'paragraph', value: 'While C++ still supports the fixed-size arrays from C, the modern and highly recommended way to handle collections of items is with the <code>std::vector</code>.' }
            ]
        },{
            subheading: 'Vectors',
            content: [
              { type: 'paragraph', value: 'A <code>std::vector</code> is part of the C++ Standard Template Library (STL). It\'s a <code>dynamic array</code>, which means its size can grow and shrink as you add or remove elements. It handles all memory management for you automatically, which is much safer than manual memory management with C-style arrays. Vectors also provide many helpful methods, like <code>.push_back()</code> to add an element to the end and <code>.size()</code> to check how many elements it contains.' }
            ]
        }],
        example: `#include <iostream>
#include <vector> // You must include the vector header

int main() {
    // Create a vector of integers. It starts empty.
    std::vector<int> numbers;

    // Add elements to the end of the vector
    numbers.push_back(10);
    numbers.push_back(20);
    numbers.push_back(30);

    // Access an element using its index
    std::cout << "The second element is: " << numbers[1] << std::endl;

    // Iterate over the vector using a range-based for loop
    for (int num : numbers) {
        std::cout << num << " ";
    }
    std::cout << std::endl;

    return 0;
}`
    },
    'strings': {
        title: 'Strings',
        explanation: [{
            subheading: 'Strings',
            content: [
              { type: 'paragraph', value: 'The standard and modern way to work with text in C++ is by using the <code>std::string</code> class, which you get by including the <code>&lt;string&gt;</code> header.' }
            ]
        },{
            subheading: 'String Class',
            content: [
              { type: 'paragraph', value: 'This is a huge improvement over C\'s character arrays. A <code>std::string</code> object automatically manages its own memory, so you don\'t have to worry about buffer overflows. It also provides many useful features. You can easily join strings together with the <code>+</code> operator, find their length with the <code>.length()</code> method, and much more, making string manipulation both safer and more convenient.' }
            ]
        }],
        example: `#include <iostream>
#include <string>

int main() {
    std::string part1 = "Hello, ";
    std::string part2 = "C++ World!";

    // Concatenate strings using the '+' operator
    std::string greeting = part1 + part2;

    std::cout << greeting << std::endl;
    std::cout << "Length: " << greeting.length() << std::endl;
    
    return 0;
}`
    },
    'error-handling': {
      title: 'Error Handling',
      explanation: [
        {
          subheading: 'Exceptions',
          content: [
            { type: 'paragraph', value: 'Modern C++ uses a system called <code>exceptions</code> for error handling. When an error occurs in a function, it can "throw" an exception object. This immediately interrupts the normal flow of the program.' },
          ]
        },
        {
          subheading: '`try...catch` Block',
          content: [
            { type: 'paragraph', value: 'To handle exceptions, you place the code that might cause an error in a <code>try</code> block. You follow it with one or more <code>catch</code> blocks. If an exception is thrown inside the `try` block, the program looks for a <code>catch</code> block that matches the type of exception thrown. If found, the code inside that `catch` block is executed.' },
            { type: 'paragraph', value: 'This system allows for a clean separation of normal code from error-handling code. Many standard library components, like `std::vector::at()`, will throw exceptions on errors (like accessing an index that is out of bounds).' }
          ]
        }
      ],
      example: `#include <iostream>
#include <vector>
#include <stdexcept> // For standard exception types like std::out_of_range

int main() {
    std::vector<int> my_vector = {10, 20, 30};

    try {
        // .at() provides bounds checking and throws an exception if the index is invalid.
        int value = my_vector.at(5); 
        std::cout << "The value is: " << value << std::endl;
    }
    // This block catches exceptions of type std::out_of_range
    catch (const std::out_of_range& e) {
        std::cerr << "Error: " << e.what() << std::endl;
        std::cerr << "You tried to access an element outside the vector's bounds." << std::endl;
    }

    return 0;
}`,
    },
    'pointers-memory': {
        title: 'Pointers & Memory',
        explanation: [{
            subheading: 'Pointers',
            content: [
              { type: 'paragraph', value: 'C++ gives you the same low-level power as C, including <code>pointers</code> (variables that store memory addresses). However, managing memory manually with pointers (<code>new</code> and <code>delete</code>) is a common source of bugs like memory leaks.' }
            ]
        },{
            subheading: 'Smart Pointers',
            content: [
              { type: 'paragraph', value: 'To solve this, modern C++ introduced <code>smart pointers</code>. Smart pointers are objects that act like pointers but automatically manage the memory they point to. When a smart pointer is destroyed (for example, when it goes out of scope), it automatically deletes the object it was managing.' }
            ]
        },{
            subheading: 'Unique Pointer',
            content: [
              { type: 'paragraph', value: 'The most common type is <code>std::unique_ptr</code>, which represents exclusive ownership of a piece of memory. Using smart pointers is the recommended way to handle dynamic memory in modern C++. It makes your code vastly safer.' }
            ]
        }],
        example: `#include <iostream>
#include <memory> // Required for smart pointers

class MyClass {
public:
    MyClass() { std::cout << "MyClass created!\\n"; }
    ~MyClass() { std::cout << "MyClass destroyed!\\n"; } // Destructor
};

int main() {
    // Create a smart pointer.
    // A MyClass object is created on the heap.
    std::unique_ptr<MyClass> smart_ptr = std::make_unique<MyClass>();

    // No need to call 'delete'. When main() ends, smart_ptr goes
    // out of scope and automatically calls the destructor.
    return 0;
}`
    },
    'object-oriented-programming': {
        title: 'Object-Oriented Programming (Classes)',
        explanation: [{
            subheading: 'Object-Oriented Programming',
            content: [
              { type: 'paragraph', value: '<code>Object-Oriented Programming</code> (OOP) is a core feature of C++. It allows you to model real-world concepts using <code>objects</code>. The blueprint for an object is called a <code>class</code>.' }
            ]
        },{
            subheading: 'Classes',
            content: [
              { type: 'paragraph', value: 'A class bundles together data (called <code>attributes</code> or member variables) and functions that operate on that data (called <code>methods</code> or member functions).' }
            ]
        },{
            subheading: 'Encapsulation',
            content: [
              { type: 'paragraph', value: 'A key principle of OOP is <code>encapsulation</code>. In C++, you can use the <code>public</code> and <code>private</code> keywords to control access. \'public\' members can be accessed from anywhere, while \'private\' members can only be accessed by the class\'s own methods. This helps protect your data from being changed in unexpected ways. The <code>constructor</code> is a special method that is called automatically when you create a new object of the class.' }
            ]
        }],
        example: `#include <iostream>
#include <string>

class Car {
private: // Data is typically private
    std::string brand;
    int year;

public: // Methods are typically public
    // Constructor
    Car(std::string b, int y) {
        brand = b;
        year = y;
    }

    // Method
    void display_info() {
        std::cout << "This is a " << year << " " << brand << "." << std::endl;
    }
};

int main() {
    // Create an object (instance) of the Car class
    Car myCar("Toyota", 2022);
    myCar.display_info();

    return 0;
}`
    },
    'file-io': {
        title: 'File I/O',
        explanation: [{
            subheading: 'File I/O',
            content: [
              { type: 'paragraph', value: 'C++ uses a stream-based approach for File I/O (Input/Output), which is found in the <code>&lt;fstream&gt;</code> header. This is a more modern, object-oriented way to handle files compared to C.' }
            ]
        },{
            subheading: 'File Streams',
            content: [
              { type: 'paragraph', value: 'You use specific stream objects for reading and writing: <ul><li><code>std::ofstream</code> (output file stream) to write data <em>to</em> a file.</li><li><code>std::ifstream</code> (input file stream) to read data <em>from</em> a file.</li></ul>' }
            ]
        },{
            subheading: 'Stream Operators',
            content: [
              { type: 'paragraph', value: 'These objects work just like <code>std::cout</code> and <code>std::cin</code>. You use the same stream insertion <code>&lt;&lt;</code> and extraction <code>&gt;&gt;</code> operators. This makes the code for writing to the console and writing to a file look very similar and intuitive. It\'s important to <code>close()</code> the file stream when you\'re done.' }
            ]
        }],
        example: `#include <iostream>
#include <fstream> // File Stream header
#include <string>

int main() {
    // Create an output file stream and open a file
    std::ofstream outFile("example.txt");
    if (outFile.is_open()) {
        outFile << "Hello from C++!" << std::endl;
        outFile << "This is a new line." << std::endl;
        outFile.close(); // Close the file
        std::cout << "Successfully wrote to file." << std::endl;
    }

    // Create an input file stream and open the same file
    std::string line;
    std::ifstream inFile("example.txt");
    if (inFile.is_open()) {
        std::cout << "Reading from file:" << std::endl;
        while (getline(inFile, line)) { // Read the file line by line
            std::cout << line << std::endl;
        }
        inFile.close(); // Close the file
    }

    return 0;
}`
    },
    'data-structures': {
        title: 'Data Structures (STL)',
        explanation: [{
            subheading: 'Standard Template Library',
            content: [
              { type: 'paragraph', value: 'One of the biggest advantages of C++ is its <code>Standard Template Library</code> (STL), which provides a rich set of pre-built, highly efficient data structures and algorithms.' }
            ]
        },{
            subheading: 'Data Structures',
            content: [
              { type: 'paragraph', value: 'Besides <code>std::vector</code> (a dynamic array), some of the most useful data structures in the STL are: <ul><li><code>std::map</code>: A collection of key-value pairs, sorted by key. Excellent for lookups, like a dictionary.</li><li><code>std::set</code>: A collection of unique items, kept in sorted order.</li><li><code>std::list</code>: A doubly-linked list, efficient at inserting or removing elements in the middle of the list.</li><li><code>std::stack</code> and <code>std::queue</code>: Adaptors that provide Last-In, First-Out and First-In, First-Out data structures.</li></ul>Using these standard containers is almost always better than building your own from scratch.' }
            ]
        }],
        example: `#include <iostream>
#include <map>
#include <string>

int main() {
    // Create a map that links string keys to integer values
    std::map<std::string, int> student_ages;

    // Add elements to the map
    student_ages["Alice"] = 20;
    student_ages["Bob"] = 22;
    student_ages.insert({"Charlie", 21});

    // Access a value using its key
    std::cout << "Bob's age is: " << student_ages["Bob"] << std::endl;

    // Iterate over the map. The 'auto' keyword lets the compiler figure out the type.
    for (const auto& pair : student_ages) {
        std::cout << pair.first << " is " << pair.second << " years old." << std::endl;
    }

    return 0;
}`
    },
    'modules-libraries': {
      title: 'Modules & Libraries',
      explanation: [
        {
          subheading: 'Headers and Source Files',
          content: [
            { type: 'paragraph', value: 'Like C, C++ code is organized into <code>.cpp</code> (source) and <code>.h</code> (header) files. Header files declare the "what" (class definitions, function signatures), while source files define the "how" (the implementation of methods and functions).' },
          ]
        },
        {
          subheading: 'Namespaces',
          content: [
            { type: 'paragraph', value: 'C++ introduced <code>namespaces</code> to prevent naming conflicts. When you use <code>std::cout</code>, you are accessing the `cout` object from the `std` (standard) namespace. You can create your own namespaces to organize your code and avoid situations where your `Vector` class clashes with a `Vector` class from a library you\'re using.' },
            { type: 'paragraph', value: 'The <code>using namespace std;</code> directive can be used to avoid typing `std::` repeatedly, but it is considered bad practice to use it in header files as it can cause name conflicts in any file that includes it.' }
          ]
        }
      ],
      example: `// --- In a file named my_math.h ---
namespace MyMath {
    // Function declaration inside a namespace
    int add(int a, int b);
}

// --- In a file named my_math.cpp ---
#include "my_math.h"
namespace MyMath {
    // Function definition inside the namespace
    int add(int a, int b) {
        return a + b;
    }
}

// --- In a file named main.cpp ---
#include <iostream>
#include "my_math.h"

int main() {
    // Call the function using its fully qualified name
    int result = MyMath::add(5, 3);
    std::cout << "Result: " << result << std::endl;
    return 0;
}`,
    },
     'algorithms': {
        title: 'Algorithms (STL)',
        explanation: [{
            subheading: 'Standard Template Library Algorithms',
            content: [
              { type: 'paragraph', value: 'The C++ Standard Template Library (STL) doesn\'t just provide data structures; it also gives you a powerful library of <code>algorithms</code> to work with them. These are found in the <code>&lt;algorithm&gt;</code> header.' }
            ]
        },{
            subheading: 'Iterators',
            content: [
              { type: 'paragraph', value: 'These algorithms are generic, meaning they can work on different types of data structures (like <code>std::vector</code> or <code>std::list</code>) through a concept called <code>iterators</code>. An iterator is an object that acts like a pointer to an element in a container.' }
            ]
        },{
            subheading: 'STL Functions',
            content: [
              { type: 'paragraph', value: 'Functions like <code>std::sort</code>, <code>std::find</code>, <code>std::count</code>, and <code>std::for_each</code> provide efficient, battle-tested implementations of common tasks. Using the STL algorithms is faster, safer, and leads to more readable code than writing these loops by hand.' }
            ]
        }],
        example: `#include <iostream>
#include <vector>
#include <algorithm> // Required for STL algorithms

void printVector(const std::vector<int>& vec) {
    for (int num : vec) {
        std::cout << num << " ";
    }
    std::cout << std::endl;
}

int main() {
    std::vector<int> nums = {64, 34, 25, 12, 22, 11, 90};
    
    std::cout << "Unsorted vector: ";
    printVector(nums);

    // Use the STL sort algorithm.
    // .begin() and .end() return iterators to the start and end of the vector.
    std::sort(nums.begin(), nums.end());

    std::cout << "Sorted vector:   ";
    printVector(nums);

    return 0;
}`
    },
    'concurrency': {
        title: 'Concurrency (std::thread)',
        explanation: [{
            subheading: 'Concurrency',
            content: [
              { type: 'paragraph', value: 'Modern C++ (since C++11) includes built-in support for <code>concurrency</code> in its standard library, which you access via the <code>&lt;thread&gt;</code> header. This provides a standard, cross-platform way to work with threads, which is a major advantage.' }
            ]
        },{
            subheading: 'Threads',
            content: [
              { type: 'paragraph', value: 'A <code>thread</code> is a separate flow of execution that can run concurrently with your main program. You can create a new thread by creating a <code>std::thread</code> object and giving it a function to run. The main program can continue to do its own work while the new thread runs in the background.' }
            ]
        },{
            subheading: 'Joining Threads',
            content: [
              { type: 'paragraph', value: 'To wait for a thread to finish its work before continuing, you call its <code>.join()</code> method. This is important to ensure your main program doesn\'t exit before your threads have completed their tasks.' }
            ]
        }],
        example: `#include <iostream>
#include <thread>
#include <chrono> // For time durations

void task(std::string name) {
    std::cout << "Task " << name << " started." << std::endl;
    // Make the thread sleep to simulate doing work
    std::this_thread::sleep_for(std::chrono::seconds(1));
    std::cout << "Task " << name << " finished." << std::endl;
}

int main() {
    std::cout << "Main program started." << std::endl;

    // Create and launch two new threads
    std::thread t1(task, "A");
    std::thread t2(task, "B");

    // Wait for the threads to complete their execution
    t1.join();
    t2.join();

    std::cout << "Main program finished." << std::endl;
    return 0;
}`
    },
    'networking': {
        title: 'Networking (Libraries)',
        explanation: [{
            subheading: 'Networking',
            content: [
              { type: 'paragraph', value: 'The C++ standard library does not include high-level networking features like HTTP clients. To perform network programming, developers rely on powerful third-party libraries that are built on top of the low-level socket APIs provided by the operating system.' }
            ]
        },{
            subheading: 'Boost.Asio',
            content: [
              { type: 'paragraph', value: 'A very popular and powerful library for this is <code>Boost.Asio</code>. It provides a comprehensive framework for both synchronous and asynchronous network programming and has heavily influenced the official C++ networking proposal.' }
            ]
        },{
            subheading: 'cpp-httplib',
            content: [
              { type: 'paragraph', value: 'For simpler tasks, especially just making HTTP requests, libraries like <code>cpp-httplib</code> are very popular. They are often header-only, meaning you can just drop a single file into your project to get started, which makes them very easy to use.' }
            ]
        }],
        example: `// NOTE: This is a conceptual example using the popular 'cpp-httplib' library.
// It requires downloading the 'httplib.h' header file to compile and run.

#include <iostream>
#include "httplib.h" // A third-party library header

int main() {
    // Create an HTTP client object for a specific server
    httplib::Client cli("http://www.example.com");

    // Send a GET request to the root path ("/")
    if (auto res = cli.Get("/")) {
        // Check the status code of the response
        if (res->status == 200) {
            std::cout << "Successfully fetched page content from example.com." << std::endl;
        } else {
            std::cout << "Server responded with status code: " << res->status << std::endl;
        }
    } else {
        // If the request failed entirely (e.g., no internet connection)
        auto err = res.error();
        std::cout << "HTTP request failed: " << httplib::to_string(err) << std::endl;
    }

    return 0;
}`
    },
    'advanced-language-features': {
        title: 'Advanced Features (Templates)',
        explanation: [{
            subheading: 'Templates',
            content: [
              { type: 'paragraph', value: '<code>Templates</code> are one of the most powerful features of C++. They are the foundation of generic programming in the language. Templates allow you to write functions and classes that can work with any data type, without having to rewrite the code for each type.' }
            ]
        },{
            subheading: 'Generic Programming',
            content: [
              { type: 'paragraph', value: 'You define a template using the <code>template &lt;typename T&gt;</code> syntax, where <code>T</code> is a placeholder for any type. When you call a template function with an <code>int</code>, the compiler generates a version of that function specifically for <code>int</code>. If you call it with a <code>std::string</code>, it generates another version for strings. This gives you the best of both worlds: the flexibility of generic code and the type safety and performance of specific code. The entire Standard Template Library (STL) is built on this concept.' }
            ]
        }],
        example: `#include <iostream>
#include <string>

// A function template. 'T' can be any type that supports the '>' operator.
template <typename T>
T get_max(T a, T b) {
    return (a > b) ? a : b;
}

int main() {
    // The compiler will generate three different versions of get_max for us:
    // one for int, one for double, and one for std::string.
    
    std::cout << "Max of 5 and 10 is: " << get_max(5, 10) << std::endl;
    std::cout << "Max of 12.5 and 9.8 is: " << get_max(12.5, 9.8) << std::endl;
    std::cout << "Max of 'hello' and 'world' is: '" << get_max(std::string("hello"), std::string("world")) << "'" << std::endl;

    return 0;
}`
    },
    'metaprogramming': {
      title: 'Metaprogramming (Templates)',
      explanation: [
        {
          subheading: 'What is Metaprogramming?',
          content: [
            { type: 'paragraph', value: '<code>Metaprogramming</code> is the act of writing programs that have other programs as their data. In C++, the primary tool for this is <strong>template metaprogramming (TMP)</strong>.' },
          ]
        },
        {
          subheading: 'Compile-Time Computation',
          content: [
            { type: 'paragraph', value: 'Template metaprogramming is a technique where you use C++ templates to perform computations at <strong>compile time</strong> rather than at runtime. The compiler itself becomes an interpreter for a purely functional language.' },
            { type: 'paragraph', value: 'This is an advanced technique used in high-performance computing and library development to generate highly optimized code. For example, you can write a template that calculates the factorial of a number at compile time, meaning the result is baked directly into your program as a constant, with zero runtime cost.' }
          ]
        }
      ],
      example: `#include <iostream>

// A template to compute the factorial of a number N at compile time.
// This is the general case, which uses recursion.
template<int N>
struct Factorial {
    // The result is calculated by multiplying N with the factorial of N-1.
    static const int value = N * Factorial<N - 1>::value;
};

// This is a "template specialization" for the base case of the recursion.
// It stops the recursion when N is 0.
template<>
struct Factorial<0> {
    static const int value = 1;
};

int main() {
    // The compiler calculates Factorial<5>::value when compiling the code.
    // The program itself just sees the final result, 120.
    const int result = Factorial<5>::value;
    std::cout << "Factorial of 5 is: " << result << std::endl;
    return 0;
}`,
    },
  },
  java: {
    'hello-world': {
        title: 'Hello, World!',
        explanation: [{
            subheading: 'Hello, World!',
            content: [
              { type: 'paragraph', value: 'Java is a class-based, object-oriented programming language. Every Java application must have at least one class, and the entry point for execution is a special method named <code>main</code>.' }
            ]
        },{
            subheading: 'The `main` Method',
            content: [
              { type: 'paragraph', value: 'The <code>main</code> method has a specific signature: <code>public static void main(String[] args)</code>. <ul><li><code>public</code> means it can be accessed from anywhere.</li><li><code>static</code> means the method belongs to the class itself, not a specific object.</li><li><code>void</code> means it doesn\'t return any value.</li></ul> To print to the console, you use <code>System.out.println()</code>, where <code>System.out</code> is the standard output stream.' }
            ]
        }],
        example: `// Every Java program is inside a class
public class HelloWorld {
    // This is the main method, the entry point of the program
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`
    },
    'variables-data-types': {
        title: 'Variables & Data Types',
        explanation: [{
            subheading: 'Statically-Typed',
            content: [
              { type: 'paragraph', value: 'Java is a <code>statically-typed</code> language. This means you must explicitly declare the data type of a variable before you can use it. This allows the Java compiler to catch type errors before the program even runs.' }
            ]
        },{
            subheading: 'Primitive Types',
            content: [
              { type: 'paragraph', value: 'Java has eight <strong>primitive</strong> data types, which are the most basic building blocks. The most common are: <ul><li><code>int</code>: For 32-bit whole numbers.</li><li><code>double</code>: For 64-bit decimal numbers.</li><li><code>boolean</code>: For <code>true</code> or <code>false</code> values.</li><li><code>char</code>: For single 16-bit Unicode characters.</li></ul>' }
            ]
        },{
            subheading: 'Object Types',
            content: [
              { type: 'paragraph', value: 'Beyond primitives, everything else in Java is an <code>Object</code>. The most common object type for text is the <code>String</code> class. Note that <code>String</code> is capitalized because it is a class, not a primitive.' }
            ]
        }],
        example: `public class Variables {
    public static void main(String[] args) {
        // Primitive types
        int age = 30;
        double price = 19.99;
        boolean isActive = true;

        // Object type
        String name = "Alice";

        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
        System.out.println("Price: " + price);
    }
}`
    },
    'operators': {
        title: 'Operators',
        explanation: [{
            subheading: 'Standard Operators',
            content: [
              { type: 'paragraph', value: 'Java uses a standard set of operators that will be familiar if you\'ve used other C-like languages.' }
            ]
        },{
            subheading: 'Arithmetic and Relational',
            content: [
              { type: 'paragraph', value: '<strong>Arithmetic operators</strong> include <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, and the remainder operator <code>%</code>. <strong>Relational operators</strong> like <code>==</code> (equal to), <code>!=</code> (not equal to), <code>&gt;</code>, and <code>&lt;</code> are used to compare values and result in a <code>boolean</code> (true or false) value.' }
            ]
        },{
            subheading: 'Logical Operators',
            content: [
              { type: 'paragraph', value: '<strong>Logical operators</strong> are used to combine boolean expressions. The most common are <code>&&</code> (logical AND) and <code>||</code> (logical OR).' }
            ]
        }],
        example: `public class Operators {
    public static void main(String[] args) {
        int a = 10;
        int b = 4;

        // Arithmetic
        System.out.println("a / b = " + (a / b)); // Integer division, result is 2
        System.out.println("a % b = " + (a % b)); // Remainder, result is 2

        // Relational
        System.out.println("Is a > b? " + (a > b)); // Prints true

        // Logical
        boolean hasLicense = true;
        boolean isSober = true;
        System.out.println("Can drive? " + (hasLicense && isSober)); // Prints true
    }
}`
    },
    'conditional-statements': {
        title: 'Conditional Statements',
        explanation: [{
            subheading: 'Making Decisions',
            content: [
              { type: 'paragraph', value: 'Conditional statements allow a program to execute different blocks of code based on certain conditions. Java uses the standard <code>if</code>, <code>else if</code>, and <code>else</code> keywords for this.' }
            ]
        },{
            subheading: 'If-Else Logic',
            content: [
              { type: 'paragraph', value: 'The program evaluates the boolean condition inside the <code>if</code> parentheses. If it is <code>true</code>, the code block that follows is executed. If it is <code>false</code>, the program checks the next <code>else if</code> condition, and so on. The final <code>else</code> block is a default that runs if none of the preceding conditions were true.' }
            ]
        }],
        example: `public class Conditionals {
    public static void main(String[] args) {
        int score = 85;

        if (score >= 90) {
            System.out.println("Grade: A");
        } else if (score >= 80) {
            System.out.println("Grade: B");
        } else if (score >= 70) {
            System.out.println("Grade: C");
        } else {
            System.out.println("Grade: F");
        }
    }
}`
    },
    'user-input': {
      title: 'User Input',
      explanation: [
        {
          subheading: 'Interactive Programs',
          content: [
            { type: 'paragraph', value: 'To get input from a user in a console application, Java provides the <code>Scanner</code> class, which is part of the <code>java.util</code> package.' },
          ]
        },
        {
          subheading: 'Using the `Scanner` Class',
          content: [
            { type: 'paragraph', value: 'First, you must import the class with <code>import java.util.Scanner;</code>. Then, you create a <code>Scanner</code> object that reads from the standard input stream, <code>System.in</code>.' },
            { type: 'paragraph', value: 'The `Scanner` class has many useful methods for reading different types of data, such as <code>nextLine()</code> to read a full line of text as a String, and <code>nextInt()</code> to read an integer. It\'s good practice to close the scanner object when you\'re finished with it to release system resources.' }
          ]
        }
      ],
      example: `import java.util.Scanner; // Import the Scanner class

public class UserInput {
    public static void main(String[] args) {
        // Create a Scanner object
        Scanner scanner = new Scanner(System.in);

        System.out.println("Enter your name:");
        String name = scanner.nextLine(); // Read a full line of text

        System.out.println("Enter your age:");
        int age = scanner.nextInt(); // Read an integer

        System.out.println("Hello, " + name + "! You are " + age + " years old.");

        scanner.close(); // Close the scanner
    }
}`,
    },
    'loops': {
        title: 'Loops',
        explanation: [{
            subheading: 'Repeating Code',
            content: [
              { type: 'paragraph', value: 'Loops are used to execute a block of code repeatedly. Java has three main types of loops: the <code>for</code> loop, the <code>while</code> loop, and the enhanced <code>for-each</code> loop.' }
            ]
        },{
            subheading: 'For and While Loops',
            content: [
              { type: 'paragraph', value: 'The traditional <code>for</code> loop is great when you know how many times you want to iterate. The <code>while</code> loop is used to loop as long as a condition is true.' }
            ]
        },{
            subheading: 'For-Each Loop',
            content: [
              { type: 'paragraph', value: 'The <code>for-each</code> loop is a cleaner, more readable way to iterate over every element in a collection, like an array or an ArrayList, without having to worry about an index variable.' }
            ]
        }],
        example: `public class Loops {
    public static void main(String[] args) {
        // Traditional for loop
        for (int i = 0; i < 3; i++) {
            System.out.println("i is " + i);
        }

        System.out.println("---");

        // For-each loop
        String[] fruits = {"Apple", "Banana", "Cherry"};
        for (String fruit : fruits) {
            System.out.println("I like " + fruit);
        }
    }
}`
    },
    'functions': {
        title: 'Functions (Methods)',
        explanation: [{
            subheading: 'Methods',
            content: [
              { type: 'paragraph', value: 'In Java, functions are called <code>methods</code>. Since Java is object-oriented, every method must belong to a class. Methods are used to break down code into smaller, reusable units.' }
            ]
        },{
            subheading: 'Method Signature',
            content: [
              { type: 'paragraph', value: 'A method definition, or <code>signature</code>, includes: <ul><li>An access modifier (like <code>public</code>).</li><li>A return type (like <code>int</code>, or <code>void</code> if it returns nothing).</li><li>The method name.</li><li>A list of parameters with their types in parentheses.</li></ul>' }
            ]
        }],
        example: `public class Methods {
    // This is a method named 'add' that takes two int parameters
    // and returns an int. It is static so we can call it without creating an object.
    public static int add(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        int result = add(5, 7); // Call the method
        System.out.println("The result is: " + result);
    }
}`
    },
    'arrays-lists': {
        title: 'Arrays & ArrayLists',
        explanation: [{
            subheading: 'Arrays',
            content: [
              { type: 'paragraph', value: 'An <code>array</code> in Java is a fixed-size container that holds a number of values of a single type. The length of an array is established when the array is created, and it cannot be changed afterwards.' }
            ]
        },{
            subheading: 'ArrayLists',
            content: [
              { type: 'paragraph', value: 'For a more flexible, dynamic collection, Java provides the <code>ArrayList</code> class from the Collections Framework. An <code>ArrayList</code> can grow and shrink in size as you add and remove elements, making it much more convenient for many situations. You must import it from <code>java.util.ArrayList</code>.' }
            ]
        }],
        example: `import java.util.ArrayList;

public class Collections {
    public static void main(String[] args) {
        // A fixed-size array
        String[] carBrands = new String[3];
        carBrands[0] = "Ford";
        carBrands[1] = "Toyota";
        carBrands[2] = "Honda";

        // A dynamic ArrayList
        ArrayList<String> cities = new ArrayList<>();
        cities.add("New York");
        cities.add("London");
        cities.add("Tokyo");

        System.out.println("First car brand: " + carBrands[0]);
        System.out.println("Second city: " + cities.get(1));
    }
}`
    },
    'strings': {
        title: 'Strings',
        explanation: [{
            subheading: 'The `String` Class',
            content: [
              { type: 'paragraph', value: 'In Java, text is handled by the built-in <code>String</code> class. Strings are objects, and they are <code>immutable</code>. This means that once a String object is created, its value cannot be changed. Any method that appears to modify a string, like <code>toUpperCase()</code>, actually returns a new String object with the modified content.' }
            ]
        },{
            subheading: 'String Methods',
            content: [
              { type: 'paragraph', value: 'The <code>String</code> class is packed with useful methods for manipulation, such as <code>.length()</code> to get the number of characters, <code>.charAt()</code> to get the character at a specific index, and <code>.equals()</code> to safely compare the content of two strings.' }
            ]
        }],
        example: `public class StringManipulation {
    public static void main(String[] args) {
        String greeting = "Hello, Java!";

        System.out.println("Length: " + greeting.length());
        System.out.println("Uppercase: " + greeting.toUpperCase());
        System.out.println("Does it start with 'Hello'? " + greeting.startsWith("Hello"));
    }
}`
    },
    'error-handling': {
      title: 'Error Handling (Exceptions)',
      explanation: [
        {
          subheading: 'Exceptions',
          content: [
            { type: 'paragraph', value: 'Java has a robust error handling mechanism based on <code>exceptions</code>. An exception is an event that disrupts the normal flow of the program. To handle these, you use a <code>try-catch</code> block.' },
          ]
        },
        {
          subheading: '`try-catch-finally`',
          content: [
            { type: 'paragraph', value: 'You place code that might throw an exception inside the <code>try</code> block. If an exception occurs, the Java runtime looks for a corresponding <code>catch</code> block that can handle that specific type of exception. This allows your program to recover gracefully instead of crashing.' },
            { type: 'paragraph', value: 'An optional <code>finally</code> block can be added, which contains code that will always be executed, whether an exception was thrown or not. This is often used for cleanup tasks, like closing files.' }
          ]
        }
      ],
      example: `public class ErrorHandling {
    public static void main(String[] args) {
        try {
            int[] numbers = {1, 2, 3};
            // This will cause an ArrayIndexOutOfBoundsException
            System.out.println(numbers[5]);
        } catch (ArrayIndexOutOfBoundsException e) {
            // This block will execute because the exception occurred
            System.out.println("Error: Tried to access an invalid array index.");
            System.out.println("Exception message: " + e.getMessage());
        } finally {
            System.out.println("The 'try-catch' is finished.");
        }
    }
}`,
    },
    'pointers-memory': {
        title: 'Pointers & Memory (References)',
        explanation: [{
            subheading: 'Automatic Memory Management',
            content: [
              { type: 'paragraph', value: 'Java does not have explicit pointers like C or C++. Instead, it manages memory automatically using a process called <strong>garbage collection</strong>. You don\'t need to manually allocate and deallocate memory, which eliminates many common programming errors like memory leaks.' }
            ]
        },{
            subheading: 'Object References',
            content: [
              { type: 'paragraph', value: 'When you create an object, the variable you use to store it is actually an <strong>object reference</strong>. This reference is like a pointer that points to the location of the object in memory (on the heap). When you assign one object variable to another, you are just copying the reference, not the object itself. Both variables will then point to the same object.' }
            ]
        }],
        example: `public class References {
    public static void main(String[] args) {
        // 'sb1' is a reference to a new StringBuilder object
        StringBuilder sb1 = new StringBuilder("Hello");

        // 'sb2' is another reference that points to the *same* object as sb1
        StringBuilder sb2 = sb1;

        // Modify the object through the second reference
        sb2.append(", World!");

        // The change is visible through the first reference because they point to the same object
        System.out.println(sb1); // Prints "Hello, World!"
    }
}`
    },
    'object-oriented-programming': {
        title: 'Object-Oriented Programming (Classes)',
        explanation: [{
            subheading: 'Object-Oriented Programming',
            content: [
              { type: 'paragraph', value: 'Java is a cornerstone of <code>Object-Oriented Programming</code> (OOP). The core idea is to bundle data and the methods that operate on that data into a single unit called an <strong>object</strong>. The blueprint for creating objects is a <code>class</code>.' }
            ]
        },{
            subheading: 'Pillars of OOP',
            content: [
              { type: 'paragraph', value: 'Key principles of OOP in Java include: <ul><li><strong>Encapsulation:</strong> Hiding the internal state of an object and requiring all interaction to be performed through an object\'s methods. This is done with access modifiers like <code>private</code>.</li><li><strong>Inheritance:</strong> Allowing a new class to inherit properties and methods from an existing class.</li><li><strong>Polymorphism:</strong> Allowing an object to take on many forms, for example, by overriding methods from a parent class.</li></ul>' }
            ]
        }],
        example: `// This is the blueprint for a Dog object
class Dog {
    // private attribute (encapsulation)
    private String name;

    // This is the constructor
    public Dog(String name) {
        this.name = name;
    }

    // This is a public method
    public void bark() {
        System.out.println(this.name + " says: Woof!");
    }
}

public class Main {
    public static void main(String[] args) {
        // Create a new Dog object (an instance of the Dog class)
        Dog myDog = new Dog("Buddy");
        myDog.bark(); // Call a method on the object
    }
}`
    },
    'file-io': {
        title: 'File I/O',
        explanation: [{
            subheading: 'File I/O',
            content: [
              { type: 'paragraph', value: 'Java\'s I/O (Input/Output) capabilities are located in the <code>java.io</code> package. A modern and convenient way to read and write files is by using the <code>Files</code> and <code>Paths</code> classes, introduced in Java 7.' }
            ]
        },{
            subheading: '`try-with-resources`',
            content: [
              { type: 'paragraph', value: 'The best practice for working with resources like files is the <code>try-with-resources</code> statement. This automatically ensures that the file is closed correctly when you are done, even if errors occur, which prevents resource leaks. Any object that implements the <code>AutoCloseable</code> interface can be used in this statement.' }
            ]
        }],
        example: `import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

public class FileIO {
    public static void main(String[] args) {
        Path path = Paths.get("example.txt");

        try {
            // Write to a file
            String content = "Hello from Java!\\nThis is a new line.";
            Files.write(path, content.getBytes());
            System.out.println("Successfully wrote to the file.");

            // Read from a file
            List<String> lines = Files.readAllLines(path);
            System.out.println("Content read from file:");
            for (String line : lines) {
                System.out.println(line);
            }

        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}`
    },
    'data-structures': {
        title: 'Data Structures (Collections)',
        explanation: [{
            subheading: 'Java Collections Framework',
            content: [
              { type: 'paragraph', value: 'Java has a rich and powerful <code>Collections Framework</code>, found in the <code>java.util</code> package, which provides numerous data structures for storing and manipulating groups of objects.' }
            ]
        },{
            subheading: 'Key Interfaces',
            content: [
              { type: 'paragraph', value: 'The most important interfaces are: <ul><li><code>List</code>: An ordered collection that allows duplicate elements. The most common implementation is <code>ArrayList</code>.</li><li><code>Set</code>: A collection that cannot contain duplicate elements. A common implementation is <code>HashSet</code>.</li><li><code>Map</code>: An object that maps keys to values. It cannot contain duplicate keys. A common implementation is <code>HashMap</code>.</li></ul>' }
            ]
        }],
        example: `import java.util.HashMap;
import java.util.Map;

public class DataStructures {
    public static void main(String[] args) {
        // A HashMap stores key-value pairs
        Map<String, Integer> studentScores = new HashMap<>();

        // Add elements to the map
        studentScores.put("Alice", 95);
        studentScores.put("Bob", 82);
        studentScores.put("Charlie", 95);

        // Access a value by its key
        System.out.println("Alice's score: " + studentScores.get("Alice"));

        // Iterate over the map
        for (Map.Entry<String, Integer> entry : studentScores.entrySet()) {
            System.out.println(entry.getKey() + ": " + entry.getValue());
        }
    }
}`
    },
    'modules-libraries': {
      title: 'Modules & Libraries (JARs & Maven)',
      explanation: [
        {
          subheading: 'Packages',
          content: [
            { type: 'paragraph', value: 'In Java, related classes and interfaces are grouped into <code>packages</code>. The <code>package</code> keyword at the top of a file specifies which package the class belongs to. To use a class from another package, you must <code>import</code> it.' },
          ]
        },
        {
          subheading: 'JAR Files',
          content: [
            { type: 'paragraph', value: 'Libraries are typically distributed as <code>JAR</code> (Java Archive) files. A JAR file is a zip file containing the compiled <code>.class</code> files, metadata, and other resources. To use a library, you add its JAR file to your project\'s "classpath".' },
          ]
        },
        {
          subheading: 'Build Tools',
          content: [
            { type: 'paragraph', value: 'Modern Java projects almost always use a build automation and dependency management tool like <strong>Maven</strong> or <strong>Gradle</strong>. Instead of manually downloading JAR files, you declare your project\'s dependencies in a configuration file (like `pom.xml` for Maven), and the tool automatically downloads and manages the required libraries for you.' }
          ]
        }
      ],
      example: `// In a file named com/example/utils/StringUtils.java
package com.example.utils;

public class StringUtils {
    public static boolean isBlank(String str) {
        return str == null || str.trim().isEmpty();
    }
}

// In a file named com/example/Main.java
package com.example;

// Import the class from the other package
import com.example.utils.StringUtils;

public class Main {
    public static void main(String[] args) {
        System.out.println(StringUtils.isBlank("  ")); // true
    }
}`,
    },
     'algorithms': {
        title: 'Algorithms (Collections)',
        explanation: [{
            subheading: 'Collections Framework',
            content: [
              { type: 'paragraph', value: 'The Java <code>Collections Framework</code> includes a utility class named <code>Collections</code> (with an \'s\') that provides a number of static methods for performing common algorithms on collections, such as sorting and searching.' }
            ]
        },{
            subheading: 'Sorting',
            content: [
              { type: 'paragraph', value: 'The <code>Collections.sort()</code> method provides an efficient, tuned implementation of a sorting algorithm (a variation of Merge Sort) that can be used to sort any <code>List</code>. Using these pre-built, optimized algorithms from the standard library is almost always better than implementing them yourself.' }
            ]
        }],
        example: `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Algorithms {
    public static void main(String[] args) {
        List<Integer> numbers = new ArrayList<>();
        numbers.add(64);
        numbers.add(34);
        numbers.add(25);
        numbers.add(12);

        System.out.println("Unsorted list: " + numbers);

        // Use the sort algorithm from the Collections class
        Collections.sort(numbers);

        System.out.println("Sorted list: " + numbers);
    }
}`
    },
    'concurrency': {
        title: 'Concurrency (Threads)',
        explanation: [{
            subheading: 'Concurrency',
            content: [
              { type: 'paragraph', value: 'Java has had strong support for <code>concurrency</code> since its earliest versions. Concurrency allows multiple threads of execution to run seemingly at the same time, which is essential for building responsive and high-performance applications.' }
            ]
        },{
            subheading: 'Threads',
            content: [
              { type: 'paragraph', value: 'A <code>Thread</code> is the basic unit of concurrency. You can create a new thread of execution by creating an instance of the <code>Thread</code> class and passing it a <code>Runnable</code> object. The <code>Runnable</code> contains the code that will be executed in the new thread.' }
            ]
        },{
            subheading: 'Synchronization',
            content: [
              { type: 'paragraph', value: 'When multiple threads access shared data, you must carefully manage access to prevent errors. Java provides the <code>synchronized</code> keyword and other concurrency utilities in the <code>java.util.concurrent</code> package to help manage this complexity safely.' }
            ]
        }],
        example: `public class Concurrency {
    public static void main(String[] args) {
        // Create a Runnable task
        Runnable task = () -> {
            String threadName = Thread.currentThread().getName();
            System.out.println("Hello from " + threadName);
        };

        // Create a new thread with the task
        Thread thread = new Thread(task);
        thread.start(); // Start the new thread

        System.out.println("Hello from the main thread!");
    }
}`
    },
    'networking': {
        title: 'Networking (HTTP Client)',
        explanation: [{
            subheading: 'Networking',
            content: [
              { type: 'paragraph', value: 'Modern Java (since Java 11) includes a powerful, built-in <code>HttpClient</code> for making network requests. This is part of the <code>java.net.http</code> package and supports modern protocols like HTTP/2 and WebSockets.' }
            ]
        },{
            subheading: 'Asynchronous Requests',
            content: [
              { type: 'paragraph', value: 'The new HTTP client is designed to be easy to use and supports both synchronous (blocking) and asynchronous (non-blocking) programming models. This makes it suitable for a wide range of applications, from simple command-line tools to high-performance microservices.' }
            ]
        }],
        example: `import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

public class Networking {
    public static void main(String[] args) {
        // Create an HttpClient
        HttpClient client = HttpClient.newHttpClient();

        // Create an HttpRequest
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("https://api.publicapis.org/random"))
                .build();

        try {
            // Send the request and get the response
            HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
            System.out.println("Status Code: " + response.statusCode());
            System.out.println("Response Body: " + response.body());
        } catch (IOException | InterruptedException e) {
            e.printStackTrace();
        }
    }
}`
    },
    'advanced-language-features': {
        title: 'Advanced Features (Streams & Lambdas)',
        explanation: [{
            subheading: 'Streams API',
            content: [
              { type: 'paragraph', value: 'Java 8 introduced the <code>Streams API</code>, which provides a powerful, functional-style way to process collections of data. A stream is a sequence of elements that you can operate on.' }
            ]
        },{
            subheading: 'Lambdas',
            content: [
              { type: 'paragraph', value: 'Streams are often used with <code>lambda expressions</code>, which are anonymous functions that you can use to implement an interface with a single method. Together, streams and lambdas allow you to write very concise and expressive code for filtering, mapping, and reducing data, similar to features in functional programming languages.' }
            ]
        }],
        example: `import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class Streams {
    public static void main(String[] args) {
        List<String> words = Arrays.asList("apple", "banana", "cherry", "apricot");

        // Use a stream to process the list
        List<String> longWordsInUppercase = words.stream() // 1. Create a stream
            .filter(s -> s.length() > 5) // 2. Filter for words longer than 5 chars
            .map(String::toUpperCase) // 3. Transform each word to uppercase
            .collect(Collectors.toList()); // 4. Collect the results into a new list

        System.out.println(longWordsInUppercase); // [BANANA, APRICOT]
    }
}`
    },
    'metaprogramming': {
      title: 'Metaprogramming (Reflection)',
      explanation: [
        {
          subheading: 'What is Metaprogramming?',
          content: [
            { type: 'paragraph', value: '<code>Metaprogramming</code> is the ability of a program to inspect and modify its own structure and behavior at runtime. In Java, this is primarily achieved through the <strong>Reflection API</strong>.' },
          ]
        },
        {
          subheading: 'Reflection API',
          content: [
            { type: 'paragraph', value: 'Reflection allows you to inspect classes, interfaces, fields, and methods at runtime, without knowing their names at compile time. You can instantiate new objects, invoke methods, and get or set field values dynamically.' },
            { type: 'paragraph', value: 'It is a very powerful feature but should be used with caution, as it can be slower than direct code and can break encapsulation. It is commonly used in frameworks for tasks like dependency injection, serialization, and creating testing tools.' }
          ]
        }
      ],
      example: `import java.lang.reflect.Method;

class Greeter {
    public void sayHello() {
        System.out.println("Hello, Reflection!");
    }
}

public class Metaprogramming {
    public static void main(String[] args) {
        try {
            // Get the Class object for Greeter
            Class<?> greeterClass = Greeter.class;
            // Create a new instance of the Greeter class
            Object greeterInstance = greeterClass.getDeclaredConstructor().newInstance();

            // Get the method named "sayHello"
            Method sayHelloMethod = greeterClass.getMethod("sayHello");

            // Invoke the method on the instance we created
            sayHelloMethod.invoke(greeterInstance);

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}`,
    },
  },
  rust: {
    'hello-world': {
        title: 'Hello, World!',
        explanation: [{
            subheading: 'Hello, World!',
            content: [
              { type: 'paragraph', value: 'Rust is a systems programming language focused on safety and performance. Its "Hello, World!" program introduces a few core ideas. Every executable Rust program must have a <code>main</code> function (<code>fn main()</code>), which is the first code that runs.' }
            ]
        },{
            subheading: '`println!` Macro',
            content: [
              { type: 'paragraph', value: 'To print text, Rust uses a <code>macro</code> called <code>println!</code>. Macros in Rust are different from functions and are identified by the exclamation mark <code>!</code>. They are a way for code to write other code, which allows them to do more than regular functions. Here, <code>println!</code> takes a string literal ("Hello, world!") and prints it to the console, followed by a new line.' }
            ]
        }],
        example: `fn main() {
    println!("Hello, world!");
}`
    },
    'variables-data-types': {
        title: 'Variables & Data Types',
        explanation: [{
            subheading: 'Statically-Typed',
            content: [
              { type: 'paragraph', value: 'Rust is a <code>statically-typed</code> language, which means it must know the type of every variable when the code is compiled. This helps catch errors early.' }
            ]
        },{
            subheading: 'Immutable by Default',
            content: [
              { type: 'paragraph', value: 'You declare variables with the <code>let</code> keyword. A key feature of Rust is that variables are <code>immutable by default</code>. This means once you assign a value to a variable, you cannot change it. This is a safety feature that helps prevent bugs. If you need a variable that you can change, you must explicitly declare it as mutable using <code>let mut</code>.' }
            ]
        },{
            subheading: 'Data Types',
            content: [
              { type: 'paragraph', value: 'Rust has standard data types like <code>i32</code> (a 32-bit signed integer), <code>f64</code> (a 64-bit float), <code>bool</code> (for <code>true</code> or <code>false</code>), and <code>char</code> for single characters.' }
            ]
        }],
        example: `fn main() {
    // An immutable variable. Its value can never be changed.
    let x = 5;
    println!("The value of x is: {}", x);

    // This would cause a compile-time error:
    // x = 6;

    // A mutable variable. We can change its value.
    let mut y = 10;
    println!("The initial value of y is: {}", y);
    y = 20;
    println!("The new value of y is: {}", y);
}`
    },
     'operators': {
        title: 'Operators',
        explanation: [{
            subheading: 'Standard Operators',
            content: [
              { type: 'paragraph', value: 'Rust includes the standard set of operators you\'d find in most programming languages: <ul><li><strong>Arithmetic:</strong> <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, and <code>%</code> (modulus for remainder).</li><li><strong>Comparison:</strong> <code>==</code>, <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>. These evaluate to a boolean (<code>true</code> or <code>false</code>).</li><li><strong>Logical:</strong> <code>&&</code> (and), <code>||</code> (or), and <code>!</code> (not). These work with boolean values to create more complex conditions.</li></ul>' }
            ]
        },{
            subheading: 'Operator Overloading',
            content: [
              { type: 'paragraph', value: 'Unlike some languages, Rust is more restrictive about operator overloading. You can\'t freely define any operator for your types. Instead, you can implement specific <code>traits</code> (like interfaces) from the standard library, such as <code>std::ops::Add</code>, to enable operators like <code>+</code> for your custom structs. This makes the process more explicit and safe.' }
            ]
        }],
        example: `fn main() {
    let a = 12;
    let b = 5;

    // Arithmetic
    println!("a % b = {}", a % b); // Remainder is 2

    // Comparison
    println!("Is a > 10? {}", a > 10); // Prints true

    // Logical
    let is_online = true;
    let has_permission = false;
    println!("Can access resource? {}", is_online && has_permission); // Prints false
}`
    },
    'conditional-statements': {
        title: 'Conditional Statements',
        explanation: [{
            subheading: 'Conditional Statements',
            content: [
              { type: 'paragraph', value: 'Rust uses <code>if</code>, <code>else if</code>, and <code>else</code> for conditional logic. The condition you check <strong>must</strong> be a <code>bool</code> (true or false). Rust will not automatically convert other types (like the number 0) to false.' }
            ]
        },{
            subheading: '`if` as an Expression',
            content: [
              { type: 'paragraph', value: 'A powerful feature in Rust is that <code>if</code> is an <code>expression</code>, not just a statement. This means it can produce a value. You can use an \'if-else\' block on the right side of a \'let\' statement to assign a value to a variable. This allows for very concise and readable code. Both blocks of the \'if-else\' expression must return a value of the same type.' }
            ]
        }],
        example: `fn main() {
    let number = 6;

    if number % 4 == 0 {
        println!("number is divisible by 4");
    } else if number % 3 == 0 {
        println!("number is divisible by 3");
    } else {
        println!("number is not divisible by 4 or 3");
    }

    // Using 'if' as an expression to assign a value
    let condition = true;
    let value = if condition { 5 } else { 0 }; // The value of the expression is 5
    println!("The value is: {}", value);
}`
    },
    'user-input': {
      title: 'User Input',
      explanation: [
        {
          subheading: 'Reading from Standard Input',
          content: [
            { type: 'paragraph', value: 'Getting user input in Rust is handled by the <code>std::io</code> module. It\'s a bit more involved than in some other languages because Rust forces you to handle potential errors explicitly.' },
          ]
        },
        {
          subheading: 'The Process',
          content: [
            { type: 'paragraph', value: 'First, you create a mutable <code>String</code> to store the user\'s input. Then, you use <code>io::stdin()</code> to get a handle to the standard input stream and call the <code>.read_line()</code> method. This method reads a line of text and appends it to your string.' },
            { type: 'paragraph', value: 'The <code>.read_line()</code> method returns a <code>Result</code> type, which might contain an error. The <code>.expect()</code> method is a simple way to handle this: if the result is an error, the program will panic and display the message you provided. For real applications, you would use more robust error handling like <code>match</code>.' }
          ]
        }
      ],
      example: `use std::io;

fn main() {
    println!("Please type something:");

    // Create a new, empty, mutable String to hold the input.
    let mut input = String::new();

    // Read a line from the standard input.
    io::stdin()
        .read_line(&mut input)
        .expect("Failed to read line"); // Handle potential I/O errors

    // The input includes the newline character, so we can trim it.
    println!("You typed: {}", input.trim());
}`,
    },
    'loops': {
        title: 'Loops',
        explanation: [{
            subheading: 'Loops',
            content: [
              { type: 'paragraph', value: 'Rust provides three ways to repeat code: <code>loop</code>, <code>while</code>, and <code>for</code>.' }
            ]
        },{
            subheading: 'Loop Types',
            content: [
              { type: 'paragraph', value: '<ul><li><code>loop</code>: This creates an infinite loop that will run forever until you explicitly tell it to stop, usually with the <code>break</code> keyword.</li><li><code>while</code>: This loop will continue as long as its condition remains <code>true</code>.</li><li><code>for</code>: This is the most common and powerful loop in Rust. It is used to iterate over a collection of items, like an array, a vector, or a range of numbers (<code>1..4</code>). It\'s safer than traditional C-style \'for\' loops because it\'s impossible to accidentally go past the end of the collection.</li></ul>' }
            ]
        }],
        example: `fn main() {
    println!("For loop:");
    // A 'for' loop over a range. The range '1..4' includes numbers 1, 2, and 3.
    for number in 1..4 {
        println!("{}!", number);
    }

    println!("---");

    println!("While loop:");
    let mut count = 3;
    while count != 0 {
        println!("{}!", count);
        count = count - 1;
    }
}`
    },
    'functions': {
        title: 'Functions',
        explanation: [{
            subheading: 'Functions',
            content: [
              { type: 'paragraph', value: 'You define functions in Rust with the <code>fn</code> keyword. By convention, function and variable names use \'snake_case\'.' }
            ]
        },{
            subheading: 'Type Annotations',
            content: [
              { type: 'paragraph', value: 'Rust is strongly typed, so you <strong>must</strong> declare the data type of every function parameter.' }
            ]
        },{
            subheading: 'Return Values',
            content: [
              { type: 'paragraph', value: 'If your function returns a value, you must declare its type after an arrow <code>-&gt;</code>. In Rust, the last line of a function is an <code>expression</code>, and its value will be automatically returned without needing the \'return\' keyword or a semicolon. You can use \'return\' to return a value early, but for the final expression, it\'s idiomatic to omit it.' }
            ]
        }],
        example: `fn main() {
    let result = add_five(10);
    println!("The result is {}", result);
}

// This function takes one parameter 'x' of type 'i32' (32-bit integer)
// and returns a value of type 'i32'.
fn add_five(x: i32) -> i32 {
    x + 5 // No semicolon means this is an expression, and its value is returned.
}`
    },
    'arrays-lists': {
        title: 'Arrays and Vectors',
        explanation: [{
            subheading: 'Arrays and Vectors',
            content: [
              { type: 'paragraph', value: 'Rust has two main types for storing a sequence of items: arrays and vectors.' }
            ]
        },{
            subheading: 'Arrays',
            content: [
              { type: 'paragraph', value: 'An <code>array</code> is a simple, fixed-size collection where all elements must have the same type. The length of an array is part of its type and cannot be changed. Arrays are useful when you know exactly how many elements you will have.' }
            ]
        },{
            subheading: 'Vectors',
            content: [
              { type: 'paragraph', value: 'A <code>vector</code> (<code>Vec&lt;T&gt;</code>) is a more flexible, growable collection provided by the standard library. It stores its data on the heap, which allows it to change size at runtime. You can add elements with <code>.push()</code> and remove them with <code>.pop()</code>. Because of their flexibility, vectors are used more often than arrays.' }
            ]
        }],
        example: `fn main() {
    // An array of type [i32; 3] (3 integers)
    let a: [i32; 3] = [1, 2, 3];
    println!("The second element of the array is: {}", a[1]);

    // A vector of integers. It starts empty.
    let mut v: Vec<i32> = Vec::new();
    // Use .push() to add elements. The vector will grow automatically.
    v.push(5);
    v.push(6);
    v.push(7);
    println!("The third element of the vector is: {}", v[2]);
}`
    },
    'strings': {
        title: 'Strings',
        explanation: [{
            subheading: 'String Types',
            content: [
              { type: 'paragraph', value: 'Rust\'s handling of strings is a key part of its focus on safety and memory management. There are two main string types: <ul><li><code>&str</code> (string slice): This is a "view" into some string data. It\'s a reference to a sequence of characters stored somewhere else, often in your program\'s binary code. String literals (like <code>"hello"</code>) are of this type. They are lightweight but immutable (you can\'t change them).</li><li><code>String</code>: This is an owned, growable string type provided by the standard library. It manages its own memory on the heap, so you can modify it, add to it, and grow it as needed.</li></ul>' }
            ]
        },{
            subheading: 'Ownership',
            content: [
              { type: 'paragraph', value: 'This distinction is crucial for Rust\'s ownership system. You\'ll often see functions that take <code>&str</code> because it\'s more flexible, as you can easily create a slice from a <code>String</code>.' }
            ]
        }],
        example: `fn main() {
    // s1 is a string slice (&str). It's a reference to text hardcoded into the program.
    let s1 = "hello";

    // s2 is an owned String. We can modify it.
    let mut s2 = String::from("world");

    // Add more text to our owned String
    s2.push_str(", welcome!");
    
    println!("s1: {}", s1);
    println!("s2: {}", s2);
}`
    },
    'error-handling': {
      title: 'Error Handling',
      explanation: [
        {
          subheading: 'Recoverable vs Unrecoverable Errors',
          content: [
            { type: 'paragraph', value: 'Rust distinguishes between two types of errors: <strong>recoverable</strong> and <strong>unrecoverable</strong>. For unrecoverable errors where there\'s no way to proceed, Rust has the <code>panic!</code> macro, which stops the program immediately.' },
          ]
        },
        {
          subheading: 'The `Result` Enum',
          content: [
            { type: 'paragraph', value: 'For recoverable errors, like a file not being found, Rust uses the <code>Result&lt;T, E&gt;</code> enum. A function that might fail will return a `Result`. This `Result` will be one of two variants: <ul><li><code>Ok(T)</code>: The operation was successful, and the `Ok` variant contains the resulting value.</li><li><code>Err(E)</code>: The operation failed, and the `Err` variant contains information about the error.</li></ul>' },
            { type: 'paragraph', value: 'The compiler forces you to handle the `Result` type, typically with a <code>match</code> statement or methods like <code>.unwrap()</code> (which will panic on an `Err`) or <code>.expect()</code>. This ensures that you can\'t accidentally ignore a potential error.' }
          ]
        }
      ],
      example: `use std::fs::File;

fn main() {
    let file_result = File::open("hello.txt");

    // We use a 'match' expression to handle both possible outcomes of the 'Result'.
    let _file = match file_result {
        Ok(file) => {
            println!("File opened successfully.");
            file // The opened file is the value of the match expression.
        },
        Err(error) => {
            // If the file doesn't exist, this block runs.
            panic!("Problem opening the file: {:?}", error);
        }
    };
}`,
    },
    'pointers-memory': {
        title: 'Pointers & Memory (Ownership and Borrowing)',
        explanation: [{
            subheading: 'Ownership System',
            content: [
              { type: 'paragraph', value: 'Rust\'s most revolutionary feature is its <code>ownership system</code>, which guarantees memory safety without a garbage collector. The compiler enforces a set of rules: <ul><li>Every value has a variable that is its <code>owner</code>.</li><li>There can only be <strong>one owner</strong> at a time.</li><li>When the owner goes out of scope, the value is <code>dropped</code> (its memory is freed).</li></ul>' }
            ]
        },{
            subheading: 'Move vs Copy',
            content: [
              { type: 'paragraph', value: 'When you pass a complex type like a <code>String</code> to a function, its ownership is <code>moved</code>. The original variable can no longer be used. For simple types like integers, the value is <code>copied</code>.' }
            ]
        },{
            subheading: 'Borrowing',
            content: [
              { type: 'paragraph', value: 'Instead of giving away ownership, you can lend it out by creating a <code>reference</code> (<code>&</code>). This is called <code>borrowing</code>. The compiler\'s "borrow checker" ensures that references never outlive the data they point to, which eliminates entire classes of bugs.' }
            ]
        }],
        example: `fn main() {
    // s1 owns a String object
    let s1 = String::from("hello");

    // Ownership of the String is moved into the function.
    // After this call, s1 is no longer valid.
    takes_ownership(s1);
    // println!("{}", s1); // This would be a compile-time error!

    let x = 5;
    // For simple types like i32, the value is copied, not moved.
    // x is still valid after this call.
    makes_copy(x);
    println!("x is still valid: {}", x);
} // x goes out of scope, then nothing happens for s1 as it was moved.

fn takes_ownership(some_string: String) {
    println!("{}", some_string);
} // Here, some_string goes out of scope and its memory is freed.

fn makes_copy(some_integer: i32) {
    println!("{}", some_integer);
} // Here, some_integer goes out of scope.`
    },
    'object-oriented-programming': {
        title: 'Object-Oriented Programming (Structs and Impl)',
        explanation: [{
            subheading: 'Structs and Impl',
            content: [
              { type: 'paragraph', value: 'Rust is not a typical object-oriented language, but it has features that provide similar benefits, like encapsulation and polymorphism, in a safe way.' }
            ]
        },{
            subheading: 'Structs',
            content: [
              { type: 'paragraph', value: 'Instead of classes, you group data together using a <code>struct</code>. To define behavior for a struct, you create an <code>implementation block</code> (<code>impl</code>). All the functions within an \'impl\' block are associated with the struct and are called its <code>methods</code>.' }
            ]
        },{
            subheading: '`self` Keyword',
            content: [
              { type: 'paragraph', value: 'The first parameter of a method is always a version of <code>self</code>, which represents the instance of the struct the method is being called on. <code>&self</code> means the method borrows the instance immutably (it can read the data but not change it), while <code>&mut self</code> would mean it borrows it mutably (it can change the data).' }
            ]
        }],
        example: `struct Rectangle {
    width: u32,
    height: u32,
}

// An implementation block for our Rectangle struct
impl Rectangle {
    // This is a method. It takes an immutable reference to 'self'.
    fn area(&self) -> u32 {
        self.width * self.height
    }
}

fn main() {
    // Create an instance of our struct
    let rect1 = Rectangle { width: 30, height: 50 };

    // Call the method on our instance
    println!(
        "The area of the rectangle is {} square pixels.",
        rect1.area()
    );
}`
    },
    'file-io': {
        title: 'File I/O',
        explanation: [{
            subheading: '`Result` Enum',
            content: [
              { type: 'paragraph', value: 'Rust handles operations that might fail, like File I/O, using a special \'enum\' called <code>Result&lt;T, E&gt;</code>. A \'Result\' can be one of two things: <code>Ok(T)</code>, containing the successful value (like the file), or <code>Err(E)</code>, containing an error.' }
            ]
        },{
            subheading: 'Error Handling',
            content: [
              { type: 'paragraph', value: 'This system forces you to handle potential errors, leading to more robust programs. You can\'t just ignore the possibility that a file might not exist. A common way to handle \'Result\' is with the <code>?</code> operator. If the result is \'Ok\', it unwraps the value and continues. If it\'s \'Err\', it immediately returns the error from the current function. This makes error handling clean and explicit.' }
            ]
        }],
        example: `use std::fs::File;
use std::io::prelude::*;

// The function returns a Result to indicate it might fail
fn main() -> std::io::Result<()> {
    // Create a file and write bytes to it. The '?' will handle any errors.
    let mut file_out = File::create("example.txt")?;
    file_out.write_all(b"Hello from Rust!")?;
    println!("Wrote to file.");

    // Open the same file for reading.
    let mut file_in = File::open("example.txt")?;
    let mut contents = String::new();
    // Read the entire file into a string.
    file_in.read_to_string(&mut contents)?;
    println!("Read from file: {}", contents);

    // If we get here, everything was successful.
    Ok(())
}`
    },
    'data-structures': {
        title: 'Data Structures (Enums and Structs)',
        explanation: [{
            subheading: 'Structs and Enums',
            content: [
              { type: 'paragraph', value: 'Rust has two incredibly powerful tools for creating custom data types: <code>structs</code> and <code>enums</code>.' }
            ]
        },{
            subheading: 'Structs',
            content: [
              { type: 'paragraph', value: 'A <code>struct</code> lets you group related data together. It\'s a "product type," meaning an instance of the struct has <em>all</em> of its fields (e.g., a \'User\' has a name <em>and</em> an ID).' }
            ]
        },{
            subheading: 'Enums',
            content: [
              { type: 'paragraph', value: 'An <code>enum</code> (enumeration) is a "sum type," meaning a value can be <em>one of</em> several possible variants. Rust\'s enums are extremely powerful because each variant can have different data associated with it. This allows you to create very expressive types that represent a set of distinct states. The <code>match</code> control flow construct is often used with enums to execute different code for each variant in a way that the compiler guarantees is exhaustive.' }
            ]
        }],
        example: `// An enum where each variant can hold different types and amounts of data
enum Message {
    Quit,
    Move { x: i32, y: i32 },
    Write(String),
    ChangeColor(u8, u8, u8),
}

// A function that uses 'match' to handle each possible variant of Message
fn process_message(msg: Message) {
    match msg {
        Message::Quit => println!("Quit message received"),
        Message::Move { x, y } => println!("Move to x: {}, y: {}", x, y),
        Message::Write(text) => println!("Text message: {}", text),
        Message::ChangeColor(r, g, b) => println!("Change color to R:{} G:{} B:{}", r, g, b),
    }
}

fn main() {
    process_message(Message::Write(String::from("hello")));
    process_message(Message::Move { x: 10, y: 20 });
}`
    },
    'modules-libraries': {
      title: 'Modules & Libraries',
      explanation: [
        {
          subheading: 'Packages, Crates, and Modules',
          content: [
            { type: 'paragraph', value: 'Rust has a sophisticated module system to manage code. <ul><li>A <strong>Package</strong> is one or more crates that provide a set of functionality. A package contains a `Cargo.toml` file that describes how to build those crates.</li><li>A <strong>Crate</strong> is the smallest unit of compilation. It can be a binary (an executable program) or a library (code meant to be used by other programs).</li><li><strong>Modules</strong> let you control the organization, scope, and privacy of paths within a crate.</li></ul>' },
          ]
        },
        {
          subheading: 'Using `use`',
          content: [
            { type: 'paragraph', value: 'You use the <code>use</code> keyword to bring paths (like functions, structs, or enums from another module) into scope, so you can refer to them with a shorter name. This is how you use both the standard library and external crates from `crates.io`, the Rust community\'s crate registry.' },
            { type: 'paragraph', value: 'The module system and the build tool, Cargo, work together to make dependency management and code organization robust and straightforward.' }
          ]
        }
      ],
      example: `// Bring the 'HashMap' data structure from the standard library's 'collections' module into scope.
use std::collections::HashMap;

mod my_module {
    pub fn my_function() {
        println!("Called my_function() from inside my_module!");
    }
}

fn main() {
    let mut map = HashMap::new();
    map.insert(1, 2);

    // Call a function from a module defined in the same file.
    my_module::my_function();
}`,
    },
     'algorithms': {
        title: 'Algorithms (Iterators)',
        explanation: [{
            subheading: 'Iterator Trait',
            content: [
              { type: 'paragraph', value: 'Rust\'s approach to algorithms is built on the <code>Iterator</code> trait. An iterator is any type that can produce a sequence of items. Collections like vectors can be converted into iterators.' }
            ]
        },{
            subheading: 'Lazy Iterators',
            content: [
              { type: 'paragraph', value: 'Iterators in Rust are <code>lazy</code>, which means they don\'t do any work until you call a "consuming" method on them, like <code>.collect()</code> or <code>.sum()</code>.' }
            ]
        },{
            subheading: 'Adaptors',
            content: [
              { type: 'paragraph', value: 'The power of iterators comes from <code>adaptors</code>: methods like <code>.map()</code>, <code>.filter()</code>, and <code>.fold()</code> that you can chain together to build up complex data processing pipelines. This approach is highly efficient because it often avoids creating intermediate collections, and it results in code that is declarative and easy to read.' }
            ]
        }],
        example: `fn main() {
    let numbers = vec![1, 2, 3, 4, 5];

    // Build a processing pipeline using iterator adaptors
    let sum_of_even_squares: i32 = numbers
        .iter()                // Create an iterator over the vector
        .filter(|&&n| n % 2 == 0) // Keep only the items where the condition is true
        .map(|&n| n * n)       // Apply a transformation to each item
        .sum();                // Consume the iterator by summing the results

    println!("The original vector: {:?}", numbers);
    println!("The sum of the squares of even numbers is: {}", sum_of_even_squares);
}`
    },
    'concurrency': {
        title: 'Concurrency (Threads and Channels)',
        explanation: [{
            subheading: 'Concurrency',
            content: [
              { type: 'paragraph', value: 'Rust\'s ownership system makes concurrent programming significantly safer than in many other languages, by preventing data races at compile time. A <code>data race</code> occurs when multiple threads access the same memory location concurrently, and at least one of them is a write, leading to unpredictable behavior.' }
            ]
        },{
            subheading: 'Threads and Channels',
            content: [
              { type: 'paragraph', value: 'You can spawn new threads with <code>std::thread::spawn</code>. To communicate between threads, Rust encourages a message-passing style using <code>channels</code>. A channel is a one-way communication pipe with a transmitter (\'tx\') and a receiver (\'rx\'). One thread sends data, and another receives it. The ownership system ensures that once you send a value down a channel, you can\'t accidentally use it again in the sending thread, which prevents many common concurrency bugs.' }
            ]
        }],
        example: `use std::sync::mpsc; // multiple producer, single consumer channel
use std::thread;

fn main() {
    // Create a new channel
    let (tx, rx) = mpsc::channel();

    // Spawn a new thread. The 'move' keyword moves ownership of 'tx' into the thread.
    thread::spawn(move || {
        let val = String::from("hi from the spawned thread");
        println!("Thread: sending message...");
        tx.send(val).unwrap(); // Send the message. 'val' is now owned by the other thread.
    });

    // In the main thread, wait to receive the message. This call blocks until a message arrives.
    let received = rx.recv().unwrap();
    println!("Main: Got message: '{}'", received);
}`
    },
    'networking': {
        title: 'Networking (Libraries)',
        explanation: [{
            subheading: 'Networking',
            content: [
              { type: 'paragraph', value: 'Rust\'s standard library provides low-level networking types like <code>TcpStream</code>, but for high-level protocols like HTTP, the community uses external libraries called <code>crates</code>.' }
            ]
        },{
            subheading: 'Crates',
            content: [
              { type: 'paragraph', value: 'The Rust ecosystem for networking is mature and powerful. <code>tokio</code> is the industry-standard asynchronous runtime that powers most networking applications. On top of this, you\'ll find popular crates like: <ul><li><code>reqwest</code>: A very convenient and easy-to-use HTTP client.</li><li><code>hyper</code>: A low-level, fast, and correct HTTP implementation, often used as a foundation for other libraries.</li><li><code>axum</code>, <code>actix-web</code>: Modern, high-performance web frameworks for building servers and APIs.</li></ul>You manage these dependencies in your project\'s <code>Cargo.toml</code> file.' }
            ]
        }],
        example: `// NOTE: This requires adding dependencies to your project's Cargo.toml file:
// [dependencies]
// reqwest = { version = "0.11", features = ["blocking", "json"] }
// serde_json = "1.0"

fn main() -> Result<(), reqwest::Error> {
    println!("Fetching a random public API...");

    // Make a blocking HTTP GET request using the reqwest crate
    let response: serde_json::Value = reqwest::blocking::get("https://api.publicapis.org/random")?
        .json()?; // The '?' handles any potential errors
    
    // Parse the JSON and get a value
    let api_name = response["entries"][0]["API"].as_str().unwrap_or("Unknown");

    println!("Found a random API: {}", api_name);

    Ok(())
}`
    },
    'advanced-language-features': {
        title: 'Advanced Features (Lifetimes)',
        explanation: [{
            subheading: 'Lifetimes',
            content: [
              { type: 'paragraph', value: '<code>Lifetimes</code> are a unique and advanced feature of Rust, and they are the final piece of the ownership system that guarantees memory safety. A lifetime annotation is a way of telling the compiler the scope for which a reference is valid.' }
            ]
        },{
            subheading: 'Lifetime Elision',
            content: [
              { type: 'paragraph', value: 'In most cases, the compiler is smart enough to figure out lifetimes for you through a process called "lifetime elision." However, in some complex situations, like a function that takes multiple references and returns one, you need to help the compiler by adding explicit lifetime annotations (like <code>&\'a str</code>).' }
            ]
        },{
            subheading: 'Borrow Checker',
            content: [
              { type: 'paragraph', value: 'These annotations don\'t change how long any of the references live. Instead, they describe the relationships between the lifetimes of multiple references, allowing the borrow checker to verify that the code is safe and will never have a dangling reference.' }
            ]
        }],
        example: `// This function takes two string slices and returns the longest one.
// The <'a> is a generic lifetime parameter.
// It tells Rust: "The returned reference will be valid for as long as *both*
// of the input references are valid."
fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() {
        x
    } else {
        y
    }
}

fn main() {
    let string1 = String::from("long string is long");
    let result;
    {
        let string2 = String::from("xyz");
        // The compiler knows 'result' can't live longer than 'string2'
        result = longest(string1.as_str(), string2.as_str());
        println!("The longest string is '{}'", result);
    } // 'string2' goes out of scope here.
    // println!("The result is {}", result); // This would be a compile-time error!
}`
    },
    'metaprogramming': {
      title: 'Metaprogramming (Macros)',
      explanation: [
        {
          subheading: 'What is Metaprogramming?',
          content: [
            { type: 'paragraph', value: '<code>Metaprogramming</code> is the concept of writing code that writes code. In Rust, this is achieved through a powerful system called <strong>macros</strong>.' },
          ]
        },
        {
          subheading: 'Declarative Macros',
          content: [
            { type: 'paragraph', value: 'The most common type of macro is a "declarative macro," defined with <code>macro_rules!</code>. These work by matching against patterns in your code and replacing them with other code. They are more powerful than simple text replacement (like in C) because they operate on the structure of the Rust code itself.' },
            { type: 'paragraph', value: 'You\'ve already been using them! <code>println!</code> is a macro. It needs to be a macro because it can take a variable number of arguments, which a normal function cannot do. Macros enable you to write powerful, concise, and type-safe abstractions.' }
          ]
        }
      ],
      example: `// A simple macro named 'say_hello' that takes no arguments.
macro_rules! say_hello {
    // The '()' indicates this macro is called with no arguments, like say_hello!()
    () => {
        // This is the code that will be generated.
        println!("Hello from a macro!");
    };
}

// A more complex macro that creates a new function.
macro_rules! create_function {
    // '$func_name:ident' matches an identifier (like a function name).
    ($func_name:ident) => {
        fn $func_name() {
            println!("This is the function named {:?}()", stringify!($func_name));
        }
    };
}

// Create a function named 'foo' using our macro.
create_function!(foo);

fn main() {
    // Call the macro.
    say_hello!();
    // Call the function that was generated by the macro.
    foo();
}`,
    },
  },
};
