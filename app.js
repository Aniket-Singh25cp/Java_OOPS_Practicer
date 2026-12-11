const questions = [
  {
    topic: "Inheritance", type: "MCQ", title: "What does this program print?",
    code: `class Animal {\n    void speak() { System.out.print("Animal"); }\n}\nclass Dog extends Animal {\n    @Override\n    void speak() { System.out.print("Dog"); }\n}\nAnimal pet = new Dog();\npet.speak();`,
    options: ["Animal", "Dog", "AnimalDog", "Compilation error"],
    answer: 1,
    explanation: "The reference type is Animal, but the object is a Dog. Java uses runtime (dynamic) dispatch for overridden instance methods, so Dog.speak() runs."
  },
  {
    topic: "Interfaces", type: "MCQ", title: "Which statement about a Java interface is true?",
    options: ["A class can implement only one interface.", "An interface can be instantiated with new.", "A class can implement multiple interfaces.", "Interface methods must all be private."],
    answer: 2,
    explanation: "A Java class may implement multiple interfaces, which lets it promise several sets of behavior. A class still extends only one class."
  },
  {
    topic: "Exceptions", type: "MCQ", title: "What is printed when this code runs?",
    code: `try {\n    int result = 10 / 0;\n    System.out.print("A");\n} catch (ArithmeticException e) {\n    System.out.print("B");\n} finally {\n    System.out.print("C");\n}`,
    options: ["A", "BC", "B", "The program does not compile"],
    answer: 1,
    explanation: "Integer division by zero throws ArithmeticException before A is printed. The catch block prints B, then finally runs and prints C."
  },
  {
    topic: "Encapsulation", type: "MCQ", title: "Why are fields commonly declared private?",
    options: ["To prevent objects from being created.", "To control access to an object's state through its methods.", "To make a class abstract.", "To allow every class to change the fields directly."],
    answer: 1,
    explanation: "Private fields hide internal state. Public methods can validate or control changes, which is the core idea of encapsulation."
  },
  {
    topic: "Constructors", type: "MCQ", title: "What is the output?",
    code: `class Base {\n    Base() { System.out.print("Base "); }\n}\nclass Child extends Base {\n    Child() { System.out.print("Child"); }\n}\nnew Child();`,
    options: ["Child Base", "Base Child", "Child", "Compilation error"],
    answer: 1,
    explanation: "A subclass constructor calls its superclass constructor first (implicitly here), so Base is printed before Child."
  },
  {
    topic: "Polymorphism", type: "MCQ", title: "Which method can be overloaded?",
    options: ["Methods with the same name but different parameter lists.", "Methods with the same name and same parameters but different return types only.", "Constructors inherited from a parent class.", "Any method declared final."],
    answer: 0,
    explanation: "Overloading is resolved from the method name and parameter list. Changing only the return type does not create a valid overload."
  },
  {
    topic: "Inheritance", type: "MCQ", title: "What does the super keyword refer to in a subclass?",
    options: ["The current object.", "The immediate parent-class part of the current object.", "Any object of the same class.", "A static instance of the parent."],
    answer: 1,
    explanation: "super is used to access superclass constructors, methods, or fields from the subclass. It is not a separate parent object."
  },
  {
    topic: "Exceptions", type: "MCQ", title: "Which exception must be caught or declared?",
    options: ["NullPointerException", "ArithmeticException", "IOException", "ArrayIndexOutOfBoundsException"],
    answer: 2,
    explanation: "IOException is checked, so Java requires it to be caught or declared with throws. The other options are unchecked RuntimeExceptions."
  },
  {
    topic: "Interfaces", type: "MCQ", title: "A class implements an interface with an abstract method. What must it do?",
    options: ["Implement the method, or be declared abstract.", "Declare every field public.", "Extend the interface.", "Create an instance of the interface."],
    answer: 0,
    explanation: "A concrete class must provide implementations for all inherited abstract methods. Alternatively, the class itself can be abstract."
  },
  {
    topic: "Inheritance", type: "MCQ", difficulty: "Hard", title: "What does this program print?",
    code: `class Parcel {\n    int size = 2;\n    int readSize() { return size; }\n}\nclass LargeParcel extends Parcel {\n    int size = 7;\n    @Override int readSize() { return size; }\n}\nParcel box = new LargeParcel();\nSystem.out.print(box.size + ":" + box.readSize() + ":" + ((LargeParcel) box).size);`,
    options: ["2:2:7", "2:7:7", "7:7:7", "Compilation error"],
    answer: 1,
    explanation: "Fields are resolved from the reference type, so box.size is Parcel.size (2). The overridden readSize() is dispatched using the runtime object, so it returns LargeParcel.size (7). The cast accesses that same child field (7)."
  },
  {
    topic: "Polymorphism", type: "MCQ", difficulty: "Hard", title: "What is printed by this call?",
    code: `class Sensor {\n    static String label() { return "sensor"; }\n}\nclass HeatSensor extends Sensor {\n    static String label() { return "heat"; }\n}\nSensor reading = new HeatSensor();\nSystem.out.print(reading.label());`,
    options: ["heat", "sensor", "sensorheat", "Compilation error"],
    answer: 1,
    explanation: "Static methods are hidden rather than overridden. The selected method is based on the declared reference type (Sensor), not the object's runtime type."
  },
  {
    topic: "Exceptions", type: "MCQ", difficulty: "Hard", title: "What value is printed?",
    code: `static int value() {\n    try {\n        return 3;\n    } finally {\n        return 8;\n    }\n}\nSystem.out.print(value());`,
    options: ["3", "8", "11", "Compilation error"],
    answer: 1,
    explanation: "The finally block runs while the method is returning. Its own return replaces the pending return value, so this prints 8. In real code, returning from finally is best avoided because it can hide exceptions and return values."
  },
  {
    topic: "Interfaces", type: "MCQ", difficulty: "Hard", title: "What does calling ping() print?",
    code: `interface Left {\n    default void ping() { System.out.print("L"); }\n}\ninterface Right {\n    default void ping() { System.out.print("R"); }\n}\nclass Device implements Left, Right {\n    public void ping() {\n        Left.super.ping();\n        Right.super.ping();\n    }\n}\nnew Device().ping();`,
    options: ["L", "R", "LR", "Compilation error"],
    answer: 2,
    explanation: "Both interfaces provide the same default method, so Device must resolve the conflict. It explicitly invokes both defaults in order, producing LR."
  },
  {
    topic: "Constructors", type: "MCQ", difficulty: "Medium", title: "What is the output of this constructor chain?",
    code: `class Badge {\n    Badge() {\n        this(4);\n        System.out.print("X");\n    }\n    Badge(int level) {\n        System.out.print(level);\n    }\n}\nnew Badge();`,
    options: ["X4", "4X", "4", "Compilation error"],
    answer: 1,
    explanation: "The no-argument constructor first delegates to Badge(int) via this(4), which prints 4. Control returns to the no-argument constructor, which then prints X."
  },
  {
    topic: "Encapsulation", type: "MCQ", difficulty: "Medium", title: "Which choice best describes an abstract class?",
    options: [
      "It can hold shared state and concrete methods while requiring subclasses to implement abstract methods.",
      "It can only contain constants and has no constructors.",
      "It can be instantiated directly whenever all its methods have bodies.",
      "A class can extend several abstract classes at once."
    ],
    answer: 0,
    explanation: "An abstract class can share fields, constructors, and implemented behavior, while declaring abstract methods for subclasses. It cannot be instantiated directly, and Java classes extend only one class."
  }
];

const coding = [
  {
    id: "OOP-204", difficulty: "Medium", points: 100,
    topic: "Inheritance", title: "Media Library Report",
    tags: ["oop", "inheritance", "abstract-class", "runtime-polymorphism", "method-overriding"],
    prompt: "Build a small media catalog. A catalog stores different media types through the same MediaItem reference and asks each object for its own storage cost and format.",
    requirements: [
      "Create an abstract MediaItem with private int id and private String title fields. Add a public constructor, public getters, and abstract long storageCost() and String getFormat() methods.",
      "Add a public final summary() method that returns: id, title, format, and storage cost separated by single spaces.",
      "Create package-private AudioTrack and PhotoCollection subclasses. Each constructor must call super(id, title).",
      "AudioTrack stores durationSeconds and returns durationSeconds × 8L from storageCost(); getFormat() returns \"AUDIO\".",
      "PhotoCollection stores photoCount and returns photoCount × 3L from storageCost(); getFormat() returns \"PHOTO\"."
    ],
    constraints: [
      "Keep MediaItem, AudioTrack, and PhotoCollection package-private; do not declare them public.",
      "All IDs, durations, and photo counts are non-negative. Durations and counts are at most 1,000,000,000."
    ],
    examples: [
      { input: 'new AudioTrack(7, "Morning", 10L).summary()', output: "7 Morning AUDIO 80" },
      { input: 'new PhotoCollection(8, "Trail", 12).summary()', output: "8 Trail PHOTO 36" }
    ],
    hint: "Keep the shared fields private in the abstract parent. The final summary method can call abstract methods, which Java dispatches to the concrete subclass at runtime.",
    starter: `abstract class MediaItem {\n    // Add private fields, constructor, getters, and abstract methods.\n}\n\nclass AudioTrack extends MediaItem {\n    // Add durationSeconds, constructor, and overrides.\n}\n\nclass PhotoCollection extends MediaItem {\n    // Add photoCount, constructor, and overrides.\n}`,
    checks: [
      { test: /abstract\s+class\s+MediaItem\b/, message: "Declare MediaItem as an abstract class." },
      { test: /private\s+int\s+id\s*;/, message: "Add the private int id field to MediaItem." },
      { test: /private\s+String\s+title\s*;/, message: "Add the private String title field to MediaItem." },
      { test: /public\s+MediaItem\s*\(\s*int\s+id\s*,\s*String\s+title\s*\)/, message: "Add the required public MediaItem(int id, String title) constructor." },
      { test: /this\.id\s*=\s*id\s*;/, message: "Initialize id in the MediaItem constructor." },
      { test: /this\.title\s*=\s*title\s*;/, message: "Initialize title in the MediaItem constructor." },
      { test: /public\s+int\s+getId\s*\(\s*\)/, message: "Add a public getId() method." },
      { test: /public\s+String\s+getTitle\s*\(\s*\)/, message: "Add a public getTitle() method." },
      { test: /public\s+abstract\s+long\s+storageCost\s*\(\s*\)\s*;/, message: "Declare abstract long storageCost() in MediaItem." },
      { test: /public\s+abstract\s+String\s+getFormat\s*\(\s*\)\s*;/, message: "Declare abstract String getFormat() in MediaItem." },
      { test: /public\s+final\s+String\s+summary\s*\(\s*\)/, message: "Add the public final summary() method." },
      { test: /getId\s*\(\s*\)[\s\S]*getTitle\s*\(\s*\)[\s\S]*getFormat\s*\(\s*\)[\s\S]*storageCost\s*\(\s*\)/, message: "Build summary() from the ID, title, format, and storage cost in that order." },
      { test: /class\s+AudioTrack\s+extends\s+MediaItem/, message: "Make AudioTrack extend MediaItem." },
      { test: /private\s+long\s+durationSeconds\s*;/, message: "Add the private long durationSeconds field to AudioTrack." },
      { test: /public\s+AudioTrack\s*\(\s*int\s+id\s*,\s*String\s+title\s*,\s*long\s+durationSeconds\s*\)/, message: "Add the required AudioTrack constructor." },
      { test: /AudioTrack\s*\([\s\S]*?super\s*\(\s*id\s*,\s*title\s*\)/, message: "Call super(id, title) from the AudioTrack constructor." },
      { test: /this\.durationSeconds\s*=\s*durationSeconds\s*;/, message: "Initialize durationSeconds in the AudioTrack constructor." },
      { test: /public\s+long\s+storageCost\s*\(\s*\)[\s\S]*?return\s+durationSeconds\s*\*\s*8L\s*;/, message: "Override storageCost() in AudioTrack to return durationSeconds * 8L." },
      { test: /public\s+String\s+getFormat\s*\(\s*\)[\s\S]*?return\s+"AUDIO"\s*;/, message: "Override getFormat() in AudioTrack to return AUDIO." },
      { test: /class\s+PhotoCollection\s+extends\s+MediaItem/, message: "Make PhotoCollection extend MediaItem." },
      { test: /private\s+int\s+photoCount\s*;/, message: "Add the private int photoCount field to PhotoCollection." },
      { test: /public\s+PhotoCollection\s*\(\s*int\s+id\s*,\s*String\s+title\s*,\s*int\s+photoCount\s*\)/, message: "Add the required PhotoCollection constructor." },
      { test: /PhotoCollection\s*\([\s\S]*?super\s*\(\s*id\s*,\s*title\s*\)/, message: "Call super(id, title) from the PhotoCollection constructor." },
      { test: /this\.photoCount\s*=\s*photoCount\s*;/, message: "Initialize photoCount in the PhotoCollection constructor." },
      { test: /public\s+long\s+storageCost\s*\(\s*\)[\s\S]*?return\s+photoCount\s*\*\s*3L\s*;/, message: "Override storageCost() in PhotoCollection to return photoCount * 3L." },
      { test: /public\s+String\s+getFormat\s*\(\s*\)[\s\S]*?return\s+"PHOTO"\s*;/, message: "Override getFormat() in PhotoCollection to return PHOTO." },
      { test: /^\s*public\s+class\s+(?:MediaItem|AudioTrack|PhotoCollection)\b/m, negate: true, message: "Keep these top-level classes package-private; remove public." }
    ],
    solution: `abstract class MediaItem {\n    private int id;\n    private String title;\n\n    public MediaItem(int id, String title) {\n        this.id = id;\n        this.title = title;\n    }\n\n    public int getId() {\n        return id;\n    }\n\n    public String getTitle() {\n        return title;\n    }\n\n    public abstract long storageCost();\n    public abstract String getFormat();\n\n    public final String summary() {\n        return getId() + " " + getTitle() + " " + getFormat() + " " + storageCost();\n    }\n}\n\nclass AudioTrack extends MediaItem {\n    private long durationSeconds;\n\n    public AudioTrack(int id, String title, long durationSeconds) {\n        super(id, title);\n        this.durationSeconds = durationSeconds;\n    }\n\n    @Override\n    public long storageCost() {\n        return durationSeconds * 8L;\n    }\n\n    @Override\n    public String getFormat() {\n        return "AUDIO";\n    }\n}\n\nclass PhotoCollection extends MediaItem {\n    private int photoCount;\n\n    public PhotoCollection(int id, String title, int photoCount) {\n        super(id, title);\n        this.photoCount = photoCount;\n    }\n\n    @Override\n    public long storageCost() {\n        return photoCount * 3L;\n    }\n\n    @Override\n    public String getFormat() {\n        return "PHOTO";\n    }\n}`
  },
  {
    id: "OOP-205", topic: "Inheritance", title: "Model a simple inheritance relationship",
    prompt: "Create a Vehicle base class with a protected brand field and a constructor. Then create a Car class that extends Vehicle, initializes the brand using super, and has a public getBrand() method.",
    hint: "Look for `class Car extends Vehicle`, a `super(brand)` constructor call, and a getter that returns the inherited field.",
    starter: `class Vehicle {\n    protected String brand;\n\n    Vehicle(String brand) {\n        // initialize brand\n    }\n}\n\nclass Car /* extend Vehicle */ {\n    // add constructor and getBrand()\n}`,
    checks: [
      { test: /class\s+Vehicle\b/, message: "Declare the Vehicle base class." },
      { test: /protected\s+String\s+brand\s*;/, message: "Declare brand as a protected String field in Vehicle." },
      { test: /Vehicle\s*\(\s*String\s+brand\s*\)/, message: "Add a Vehicle constructor that accepts a String brand." },
      { test: /class\s+Car\s+extends\s+Vehicle/, message: "Make Car extend Vehicle." },
      { test: /super\s*\(\s*brand\s*\)/, message: "Call super(brand) in the Car constructor to initialize the parent." },
      { test: /getBrand\s*\(\s*\)/, message: "Add a getBrand() method." },
      { test: /return\s+brand\s*;/, message: "Return the inherited brand field from getBrand()." }
    ],
    solution: `class Vehicle {\n    protected String brand;\n\n    Vehicle(String brand) {\n        this.brand = brand;\n    }\n}\n\nclass Car extends Vehicle {\n    Car(String brand) {\n        super(brand);\n    }\n\n    public String getBrand() {\n        return brand;\n    }\n}`
  },
  {
    id: "OOP-206", topic: "Interfaces", title: "Implement an interface",
    prompt: "Define a Drawable interface with a void draw() method. Create a Circle class that implements Drawable and prints \"Drawing circle\" from its draw() method.",
    hint: "Use `interface Drawable`, then `class Circle implements Drawable`. The implementation must be public and match the method signature.",
    starter: `// define Drawable\n\n// define Circle and implement draw()`,
    checks: [
      { test: /interface\s+Drawable\b/, message: "Declare the Drawable interface." },
      { test: /void\s+draw\s*\(\s*\)\s*;/, message: "Declare void draw() in the interface." },
      { test: /class\s+Circle\s+implements\s+Drawable/, message: "Declare Circle as implementing Drawable." },
      { test: /public\s+void\s+draw\s*\(\s*\)/, message: "Implement draw() as a public method in Circle." },
      { test: /System\.out\.print(?:ln)?\s*\(\s*"Drawing circle"\s*\)/, message: "Print the exact text Drawing circle in draw()." }
    ],
    solution: `interface Drawable {\n    void draw();\n}\n\nclass Circle implements Drawable {\n    @Override\n    public void draw() {\n        System.out.println("Drawing circle");\n    }\n}`
  },
  {
    id: "OOP-207", topic: "Exceptions", title: "Handle invalid input safely",
    prompt: "Write a method divide(int a, int b) that returns a / b. If b is zero, throw IllegalArgumentException with the message \"divisor must not be zero\".",
    hint: "Check `b == 0` before dividing, throw the requested exception, then return the quotient.",
    starter: `public static int divide(int a, int b) {\n    // validate b\n    // return the quotient\n}`,
    checks: [
      { test: /divide\s*\(\s*int\s+a\s*,\s*int\s+b\s*\)/, message: "Declare divide with two int parameters named a and b." },
      { test: /if\s*\(\s*b\s*==\s*0\s*\)/, message: "Check whether b is zero before dividing." },
      { test: /throw\s+new\s+IllegalArgumentException\s*\(/, message: "Throw a new IllegalArgumentException when the divisor is zero." },
      { test: /"divisor must not be zero"/, message: "Use the required exception message: divisor must not be zero." },
      { test: /return\s+a\s*\/\s*b\s*;/, message: "Return a / b for valid input." }
    ],
    solution: `public static int divide(int a, int b) {\n    if (b == 0) {\n        throw new IllegalArgumentException("divisor must not be zero");\n    }\n    return a / b;\n}`
  },
  {
    id: "OOP-311", difficulty: "Medium", points: 100,
    topic: "Exceptions", title: "Renew a paused subscription",
    tags: ["oop", "exception-handling", "custom-exceptions", "checked-exceptions", "encapsulation"],
    prompt: "Implement a subscription renewal flow using a checked exception hierarchy. Paused plans must be rejected before the requested renewal duration is validated.",
    requirements: [
      "Create package-private PlanException extending Exception, with a public constructor that forwards its message to super.",
      "Create InvalidDaysException extending PlanException. Store the invalid value in a private int days field; its constructor sets the message to \"Invalid renewal days: \" + days, and getDays() returns the value.",
      "Create PlanPausedException extending PlanException. Its no-argument constructor uses the message \"Subscription is paused\".",
      "Create Subscription with private int daysRemaining and private boolean paused. Its constructor accepts initial days and starts unpaused.",
      "Add public getDaysRemaining(), isPaused(), pause(), and resume() methods.",
      "Add public renew(int days) throws PlanException. Check paused first and throw PlanPausedException; then reject days <= 0 with InvalidDaysException; otherwise add days to daysRemaining."
    ],
    constraints: [
      "Keep all top-level classes package-private.",
      "Initial days are between 0 and 3,650. Renewal days are between -365 and 3,650."
    ],
    examples: [
      { input: 'new Subscription(12); renew(30)', output: "daysRemaining = 42" },
      { input: 'subscription.pause(); renew(0)', output: "Subscription is paused" }
    ],
    hint: "Both custom exceptions are checked because their parent extends Exception. Preserve the required validation order inside renew().",
    starter: `class PlanException /* extend Exception */ {\n    // Add a message constructor.\n}\n\nclass InvalidDaysException /* extend PlanException */ {\n    // Add the days field, constructor, and getter.\n}\n\nclass PlanPausedException /* extend PlanException */ {\n    // Add a no-argument constructor.\n}\n\nclass Subscription {\n    // Add state, constructor, controls, and renew().\n}`,
    checks: [
      { test: /class\s+PlanException\s+extends\s+Exception/, message: "Make PlanException extend Exception so it is checked." },
      { test: /public\s+PlanException\s*\(\s*String\s+message\s*\)/, message: "Add the public PlanException(String message) constructor." },
      { test: /super\s*\(\s*message\s*\)/, message: "Forward the PlanException message to super(message)." },
      { test: /class\s+InvalidDaysException\s+extends\s+PlanException/, message: "Make InvalidDaysException extend PlanException." },
      { test: /private\s+int\s+days\s*;/, message: "Add the private int days field to InvalidDaysException." },
      { test: /public\s+InvalidDaysException\s*\(\s*int\s+days\s*\)/, message: "Add the public InvalidDaysException(int days) constructor." },
      { test: /"Invalid renewal days: "\s*\+\s*days/, message: "Use the required InvalidDaysException message." },
      { test: /public\s+int\s+getDays\s*\(\s*\)/, message: "Add a public getDays() method." },
      { test: /class\s+PlanPausedException\s+extends\s+PlanException/, message: "Make PlanPausedException extend PlanException." },
      { test: /public\s+PlanPausedException\s*\(\s*\)/, message: "Add the public no-argument PlanPausedException constructor." },
      { test: /"Subscription is paused"/, message: "Use the required paused-plan message." },
      { test: /class\s+Subscription\b/, message: "Declare the Subscription class." },
      { test: /private\s+int\s+daysRemaining\s*;/, message: "Add the private int daysRemaining field." },
      { test: /private\s+boolean\s+paused\s*;/, message: "Add the private boolean paused field." },
      { test: /public\s+Subscription\s*\(\s*int\s+initialDays\s*\)/, message: "Add the public Subscription(int initialDays) constructor." },
      { test: /public\s+int\s+getDaysRemaining\s*\(\s*\)/, message: "Add getDaysRemaining()." },
      { test: /public\s+boolean\s+isPaused\s*\(\s*\)/, message: "Add isPaused()." },
      { test: /public\s+void\s+pause\s*\(\s*\)/, message: "Add pause()." },
      { test: /public\s+void\s+resume\s*\(\s*\)/, message: "Add resume()." },
      { test: /public\s+void\s+renew\s*\(\s*int\s+days\s*\)\s*throws\s+PlanException/, message: "Declare renew(int days) throws PlanException." },
      { test: /renew\s*\([\s\S]*?if\s*\(\s*paused\s*\)[\s\S]*?throw\s+new\s+PlanPausedException\s*\(\s*\)[\s\S]*?if\s*\(\s*days\s*<=\s*0\s*\)[\s\S]*?throw\s+new\s+InvalidDaysException\s*\(\s*days\s*\)[\s\S]*?daysRemaining\s*\+=\s*days/, message: "In renew(), check paused first, then invalid days, then add valid days." },
      { test: /^\s*public\s+class\s+(?:PlanException|InvalidDaysException|PlanPausedException|Subscription)\b/m, negate: true, message: "Keep all top-level classes package-private; remove public." }
    ],
    solution: `class PlanException extends Exception {\n    public PlanException(String message) {\n        super(message);\n    }\n}\n\nclass InvalidDaysException extends PlanException {\n    private int days;\n\n    public InvalidDaysException(int days) {\n        super("Invalid renewal days: " + days);\n        this.days = days;\n    }\n\n    public int getDays() {\n        return days;\n    }\n}\n\nclass PlanPausedException extends PlanException {\n    public PlanPausedException() {\n        super("Subscription is paused");\n    }\n}\n\nclass Subscription {\n    private int daysRemaining;\n    private boolean paused;\n\n    public Subscription(int initialDays) {\n        this.daysRemaining = initialDays;\n        this.paused = false;\n    }\n\n    public int getDaysRemaining() {\n        return daysRemaining;\n    }\n\n    public boolean isPaused() {\n        return paused;\n    }\n\n    public void pause() {\n        paused = true;\n    }\n\n    public void resume() {\n        paused = false;\n    }\n\n    public void renew(int days) throws PlanException {\n        if (paused) {\n            throw new PlanPausedException();\n        }\n        if (days <= 0) {\n            throw new InvalidDaysException(days);\n        }\n        daysRemaining += days;\n    }\n}`
  },
  {
    id: "OOP-101", difficulty: "Easy", points: 50,
    topic: "Encapsulation", title: "Workshop Wallet",
    tags: ["oop", "classes-and-objects", "encapsulation", "instance-state"],
    prompt: "Each workshop participant gets a separate wallet of practice credits. Implement a wallet that safely spends credits without allowing a balance below zero.",
    requirements: [
      "Create a package-private WorkshopWallet with private String owner and private int credits fields.",
      "Add a public constructor, getOwner(), and getCredits().",
      "spend(int amount) returns false and changes nothing when amount <= 0 or exceeds the current credits. Otherwise it deducts the amount and returns true.",
      "card() returns the owner's name, then \" | \", then the remaining credits. Wallet data belongs to each object, not the class."
    ],
    constraints: ["The initial credit balance is between 0 and 1,000,000.", "Spend attempts may be zero or negative."],
    examples: [
      { input: 'wallet = new WorkshopWallet("Mira", 12); wallet.spend(5); wallet.card()', output: "Mira | 7" },
      { input: 'wallet = new WorkshopWallet("Omar", 3); wallet.spend(4); wallet.card()', output: "Omar | 3 (spend returns false)" }
    ],
    hint: "Validate the amount before changing credits. Use instance fields so spending from one wallet cannot change another.",
    starter: `class WorkshopWallet {\n    // Add private fields, constructor, getters, spend(), and card().\n}`,
    checks: [
      { test: /class\s+WorkshopWallet\b/, message: "Declare the WorkshopWallet class." },
      { test: /private\s+String\s+owner\s*;/, message: "Add the private String owner field." },
      { test: /private\s+int\s+credits\s*;/, message: "Add the private int credits field." },
      { test: /public\s+WorkshopWallet\s*\(\s*String\s+owner\s*,\s*int\s+credits\s*\)/, message: "Add the required public constructor." },
      { test: /this\.owner\s*=\s*owner\s*;/, message: "Initialize owner in the constructor." },
      { test: /this\.credits\s*=\s*credits\s*;/, message: "Initialize credits in the constructor." },
      { test: /public\s+String\s+getOwner\s*\(\s*\)/, message: "Add getOwner()." },
      { test: /public\s+int\s+getCredits\s*\(\s*\)/, message: "Add getCredits()." },
      { test: /public\s+boolean\s+spend\s*\(\s*int\s+amount\s*\)/, message: "Add public boolean spend(int amount)." },
      { test: /spend\s*\([\s\S]*?if\s*\(\s*amount\s*<=\s*0\s*\|\|\s*amount\s*>\s*credits\s*\)[\s\S]*?return\s+false\s*;[\s\S]*?credits\s*-=\s*amount\s*;[\s\S]*?return\s+true\s*;/, message: "Reject invalid spending before changing credits, then deduct and return true." },
      { test: /public\s+String\s+card\s*\(\s*\)[\s\S]*?owner\s*\+\s*" \| "\s*\+\s*credits/, message: "Return owner and remaining credits in the required card() format." },
      { test: /^\s*public\s+class\s+WorkshopWallet\b/m, negate: true, message: "Keep WorkshopWallet package-private; remove public." }
    ],
    solution: `class WorkshopWallet {\n    private String owner;\n    private int credits;\n\n    public WorkshopWallet(String owner, int credits) {\n        this.owner = owner;\n        this.credits = credits;\n    }\n\n    public String getOwner() {\n        return owner;\n    }\n\n    public int getCredits() {\n        return credits;\n    }\n\n    public boolean spend(int amount) {\n        if (amount <= 0 || amount > credits) {\n            return false;\n        }\n        credits -= amount;\n        return true;\n    }\n\n    public String card() {\n        return owner + " | " + credits;\n    }\n}`
  },
  {
    id: "OOP-208", difficulty: "Medium", points: 75,
    topic: "Interfaces", title: "Alert Channel Dispatcher",
    tags: ["oop", "interfaces", "polymorphism", "method-overriding"],
    prompt: "An alert service sends the same message through different delivery channels. Define one interface and let each channel format its own output while the service depends only on the interface.",
    requirements: [
      "Declare a package-private MessageChannel interface with String render(String destination, String message).",
      "EmailChannel implements MessageChannel and formats output as \"EMAIL|destination|message\".",
      "PushChannel implements MessageChannel and formats output as \"PUSH|destination|message\".",
      "AlertService has public static dispatch(MessageChannel channel, String destination, String message), which returns channel.render(destination, message).",
      "Do not mark any top-level type public."
    ],
    constraints: ["Destination and message are non-null, non-empty strings without the | character."],
    examples: [
      { input: 'AlertService.dispatch(new EmailChannel(), "lee@example.test", "Build complete")', output: "EMAIL|lee@example.test|Build complete" },
      { input: 'AlertService.dispatch(new PushChannel(), "device-42", "Review PR")', output: "PUSH|device-42|Review PR" }
    ],
    hint: "The service should not check which concrete channel it received. Call render() through the MessageChannel reference and let overriding choose the implementation.",
    starter: `interface MessageChannel {\n    // Declare render(destination, message).\n}\n\nclass EmailChannel implements MessageChannel {\n    // Implement render().\n}\n\nclass PushChannel implements MessageChannel {\n    // Implement render().\n}\n\nclass AlertService {\n    // Add static dispatch() using the interface type.\n}`,
    checks: [
      { test: /interface\s+MessageChannel\b/, message: "Declare the MessageChannel interface." },
      { test: /String\s+render\s*\(\s*String\s+destination\s*,\s*String\s+message\s*\)\s*;/, message: "Declare the required render(destination, message) method." },
      { test: /class\s+EmailChannel\s+implements\s+MessageChannel/, message: "Make EmailChannel implement MessageChannel." },
      { test: /class\s+PushChannel\s+implements\s+MessageChannel/, message: "Make PushChannel implement MessageChannel." },
      { test: /class\s+EmailChannel[\s\S]*?public\s+String\s+render\s*\(\s*String\s+destination\s*,\s*String\s+message\s*\)/, message: "Implement render() as a public method in EmailChannel." },
      { test: /class\s+PushChannel[\s\S]*?public\s+String\s+render\s*\(\s*String\s+destination\s*,\s*String\s+message\s*\)/, message: "Implement render() as a public method in PushChannel." },
      { test: /"EMAIL\|"\s*\+\s*destination\s*\+\s*"\|"\s*\+\s*message/, message: "Format EmailChannel output as EMAIL|destination|message." },
      { test: /"PUSH\|"\s*\+\s*destination\s*\+\s*"\|"\s*\+\s*message/, message: "Format PushChannel output as PUSH|destination|message." },
      { test: /class\s+AlertService\b/, message: "Declare AlertService." },
      { test: /public\s+static\s+String\s+dispatch\s*\(\s*MessageChannel\s+channel\s*,\s*String\s+destination\s*,\s*String\s+message\s*\)/, message: "Add the required static dispatch() method using MessageChannel." },
      { test: /return\s+channel\.render\s*\(\s*destination\s*,\s*message\s*\)\s*;/, message: "Delegate through channel.render(); avoid hard-coding concrete channel types." },
      { test: /^\s*public\s+(?:interface|class)\s+(?:MessageChannel|EmailChannel|PushChannel|AlertService)\b/m, negate: true, message: "Keep every top-level type package-private; remove public." }
    ],
    solution: `interface MessageChannel {\n    String render(String destination, String message);\n}\n\nclass EmailChannel implements MessageChannel {\n    @Override\n    public String render(String destination, String message) {\n        return "EMAIL|" + destination + "|" + message;\n    }\n}\n\nclass PushChannel implements MessageChannel {\n    @Override\n    public String render(String destination, String message) {\n        return "PUSH|" + destination + "|" + message;\n    }\n}\n\nclass AlertService {\n    public static String dispatch(MessageChannel channel, String destination, String message) {\n        return channel.render(destination, message);\n    }\n}`
  },
  {
    id: "OOP-312", difficulty: "Medium", points: 100,
    topic: "Exceptions", title: "Bank Account: Safe Transactions",
    tags: ["oop", "exceptions", "custom-exceptions", "encapsulation"],
    prompt: "Build a bank account that protects its balance. Valid deposits and withdrawals update the account, while invalid amounts and overdrafts raise different checked exceptions without changing the balance.",
    requirements: [
      "Create package-private checked BankingException with a public message constructor that calls super(message).",
      "Create InvalidTransactionException extending BankingException; its constructor accepts a long amount and formats the message as \"Amount must be positive: \" followed by that amount.",
      "Create InsufficientFundsException extending BankingException; its constructor accepts requested and available balances and reports both in its message.",
      "Create package-private BankAccount with private String owner and private long balance, a public constructor, and public getBalance().",
      "Add public deposit(long amount) throws BankingException. Reject amount <= 0 with InvalidTransactionException; otherwise add it to balance.",
      "Add public withdraw(long amount) throws BankingException. Reject non-positive amounts first, then overdrafts; only subtract after both validations pass."
    ],
    constraints: [
      "Keep all top-level types package-private.",
      "The opening balance and each transaction amount are within 0..1,000,000,000."
    ],
    examples: [
      { input: 'new BankAccount("Nia", 100); deposit(50); getBalance()', output: "150" },
      { input: 'new BankAccount("Omar", 80); withdraw(120)', output: "Insufficient funds: requested=120, available=80; balance remains 80" }
    ],
    hint: "Validate before mutating state. Catch the specific checked exception in the test harness to confirm the right failure path was used.",
    starter: `class BankingException /* extend Exception */ {\n    // Add a message constructor.\n}\n\nclass InvalidTransactionException /* extend BankingException */ {\n    // Add a constructor that receives the rejected amount.\n}\n\nclass InsufficientFundsException /* extend BankingException */ {\n    // Add a constructor that receives requested and available amounts.\n}\n\nclass BankAccount {\n    // Add owner, balance, deposit(), withdraw(), and getBalance().\n}`,
    checks: [
      { test: /class\s+BankingException\s+extends\s+Exception/, message: "Make BankingException extend Exception so callers must handle it." },
      { test: /public\s+BankingException\s*\(\s*String\s+message\s*\)[\s\S]*?super\s*\(\s*message\s*\)/, message: "Add the public message constructor and forward it to Exception." },
      { test: /class\s+InvalidTransactionException\s+extends\s+BankingException/, message: "Make InvalidTransactionException extend BankingException." },
      { test: /public\s+InvalidTransactionException\s*\(\s*long\s+amount\s*\)[\s\S]*?"Amount must be positive: "\s*\+\s*amount/, message: "Format InvalidTransactionException with the rejected amount." },
      { test: /class\s+InsufficientFundsException\s+extends\s+BankingException/, message: "Make InsufficientFundsException extend BankingException." },
      { test: /"Insufficient funds: requested="\s*\+\s*requested\s*\+\s*", available="\s*\+\s*available/, message: "Include requested and available values in the overdraft message." },
      { test: /private\s+String\s+owner\s*;[\s\S]*private\s+long\s+balance\s*;/, message: "Keep the account owner and balance in private instance fields." },
      { test: /public\s+BankAccount\s*\(\s*String\s+owner\s*,\s*long\s+openingBalance\s*\)/, message: "Add BankAccount(String owner, long openingBalance)." },
      { test: /public\s+long\s+getBalance\s*\(\s*\)/, message: "Add the public getBalance() accessor." },
      { test: /public\s+void\s+deposit\s*\(\s*long\s+amount\s*\)\s*throws\s+BankingException/, message: "Declare deposit(long) with the checked BankingException." },
      { test: /deposit\s*\([\s\S]*?if\s*\(\s*amount\s*<=\s*0\s*\)[\s\S]*?throw\s+new\s+InvalidTransactionException\s*\(\s*amount\s*\)[\s\S]*?balance\s*\+=\s*amount/, message: "Reject non-positive deposits before adding to balance." },
      { test: /public\s+void\s+withdraw\s*\(\s*long\s+amount\s*\)\s*throws\s+BankingException/, message: "Declare withdraw(long) with the checked BankingException." },
      { test: /withdraw\s*\([\s\S]*?if\s*\(\s*amount\s*<=\s*0\s*\)[\s\S]*?throw\s+new\s+InvalidTransactionException\s*\(\s*amount\s*\)[\s\S]*?if\s*\(\s*amount\s*>\s*balance\s*\)[\s\S]*?throw\s+new\s+InsufficientFundsException\s*\(\s*amount\s*,\s*balance\s*\)[\s\S]*?balance\s*-=\s*amount/, message: "Validate amount and available funds before changing the balance." },
      { test: /^\s*public\s+(?:class|interface)\s+(?:BankingException|InvalidTransactionException|InsufficientFundsException|BankAccount)\b/m, negate: true, message: "Keep every top-level type package-private." }
    ],
    solution: `class BankingException extends Exception {\n    public BankingException(String message) {\n        super(message);\n    }\n}\n\nclass InvalidTransactionException extends BankingException {\n    public InvalidTransactionException(long amount) {\n        super("Amount must be positive: " + amount);\n    }\n}\n\nclass InsufficientFundsException extends BankingException {\n    public InsufficientFundsException(long requested, long available) {\n        super("Insufficient funds: requested=" + requested + ", available=" + available);\n    }\n}\n\nclass BankAccount {\n    private String owner;\n    private long balance;\n\n    public BankAccount(String owner, long openingBalance) {\n        this.owner = owner;\n        this.balance = openingBalance;\n    }\n\n    public long getBalance() {\n        return balance;\n    }\n\n    public void deposit(long amount) throws BankingException {\n        if (amount <= 0) {\n            throw new InvalidTransactionException(amount);\n        }\n        balance += amount;\n    }\n\n    public void withdraw(long amount) throws BankingException {\n        if (amount <= 0) {\n            throw new InvalidTransactionException(amount);\n        }\n        if (amount > balance) {\n            throw new InsufficientFundsException(amount, balance);\n        }\n        balance -= amount;\n    }\n}`
  },
  {
    id: "OOP-313", difficulty: "Medium", points: 100,
    topic: "Inheritance", title: "Vehicle Registry: Rental Quotes",
    tags: ["oop", "inheritance", "abstract-class", "method-overriding", "runtime-polymorphism"],
    prompt: "Model a small rental fleet with a shared vehicle contract, a motor-vehicle middle layer, and two specialized vehicle types. A registry should be able to quote a daily price through a base-class reference.",
    requirements: [
      "Create abstract package-private Vehicle with private String registration and private long baseRate, a public constructor, abstract getType(), and public dailyRate().",
      "Add public final quote() to Vehicle; return registration, getType(), and dailyRate() separated by spaces.",
      "Create abstract MotorVehicle extends Vehicle with private int engineCC. Its dailyRate() adds engineCC / 100 to the base rate.",
      "Create ElectricCar extends MotorVehicle with private int batteryKwh; its rate adds batteryKwh * 3L to the inherited motor rate and its type is \"ELECTRIC\".",
      "Create DeliveryVan extends MotorVehicle with private int cargoUnits; its rate adds cargoUnits * 5L and its type is \"DELIVERY\".",
      "Call super constructors correctly and keep all top-level classes package-private."
    ],
    constraints: [
      "Rates, engine sizes, battery capacities, and cargo units are non-negative.",
      "Integer division is used for engineCC / 100."
    ],
    examples: [
      { input: 'Vehicle v = new ElectricCar("EV-21", 100, 200, 60); v.quote()', output: "EV-21 ELECTRIC 282" },
      { input: 'Vehicle v = new DeliveryVan("VAN-4", 200, 400, 30); v.quote()', output: "VAN-4 DELIVERY 354" }
    ],
    hint: "Keep each surcharge in the class that owns that field. Calling super.dailyRate() lets the child add its own cost without duplicating the base calculation.",
    starter: `abstract class Vehicle {\n    // Add shared fields, constructor, getType(), dailyRate(), and quote().\n}\n\nabstract class MotorVehicle extends Vehicle {\n    // Add engineCC and the engine surcharge.\n}\n\nclass ElectricCar extends MotorVehicle {\n    // Add batteryKwh, type, and electric rate.\n}\n\nclass DeliveryVan extends MotorVehicle {\n    // Add cargoUnits, type, and delivery rate.\n}`,
    checks: [
      { test: /abstract\s+class\s+Vehicle\b/, message: "Declare Vehicle as an abstract base class." },
      { test: /private\s+String\s+registration\s*;[\s\S]*private\s+long\s+baseRate\s*;/, message: "Add private registration and baseRate fields to Vehicle." },
      { test: /public\s+Vehicle\s*\(\s*String\s+registration\s*,\s*long\s+baseRate\s*\)/, message: "Add the required Vehicle constructor." },
      { test: /public\s+abstract\s+String\s+getType\s*\(\s*\)\s*;/, message: "Declare abstract getType() in Vehicle." },
      { test: /public\s+long\s+dailyRate\s*\(\s*\)/, message: "Add the base dailyRate() implementation." },
      { test: /public\s+final\s+String\s+quote\s*\(\s*\)[\s\S]*registration[\s\S]*getType\s*\(\s*\)[\s\S]*dailyRate\s*\(\s*\)/, message: "Build quote() from registration, dynamic type, and dynamic rate." },
      { test: /abstract\s+class\s+MotorVehicle\s+extends\s+Vehicle/, message: "Add the abstract MotorVehicle inheritance layer." },
      { test: /private\s+int\s+engineCC\s*;/, message: "Store engineCC privately in MotorVehicle." },
      { test: /MotorVehicle\s*\([\s\S]*?super\s*\(\s*registration\s*,\s*baseRate\s*\)/, message: "Forward registration and baseRate from MotorVehicle to Vehicle." },
      { test: /public\s+long\s+dailyRate\s*\(\s*\)[\s\S]*?super\.dailyRate\s*\(\s*\)\s*\+\s*engineCC\s*\/\s*100/, message: "Add the integer engine surcharge to the inherited daily rate." },
      { test: /class\s+ElectricCar\s+extends\s+MotorVehicle/, message: "Make ElectricCar extend MotorVehicle." },
      { test: /private\s+int\s+batteryKwh\s*;[\s\S]*return\s+"ELECTRIC"/, message: "Add ElectricCar battery capacity and its ELECTRIC type." },
      { test: /ElectricCar\s*\([\s\S]*?super\s*\(\s*registration\s*,\s*baseRate\s*,\s*engineCC\s*\)/, message: "Forward the shared motor details from the ElectricCar constructor." },
      { test: /class\s+DeliveryVan\s+extends\s+MotorVehicle/, message: "Make DeliveryVan extend MotorVehicle." },
      { test: /private\s+int\s+cargoUnits\s*;[\s\S]*return\s+"DELIVERY"/, message: "Add DeliveryVan cargo units and its DELIVERY type." },
      { test: /DeliveryVan\s*\([\s\S]*?super\s*\(\s*registration\s*,\s*baseRate\s*,\s*engineCC\s*\)/, message: "Forward the shared motor details from the DeliveryVan constructor." },
      { test: /return\s+super\.dailyRate\s*\(\s*\)\s*\+\s*batteryKwh\s*\*\s*3L/, message: "Add the battery surcharge to the inherited ElectricCar rate." },
      { test: /return\s+super\.dailyRate\s*\(\s*\)\s*\+\s*cargoUnits\s*\*\s*5L/, message: "Add the cargo surcharge to the inherited DeliveryVan rate." },
      { test: /^\s*public\s+(?:abstract\s+)?class\s+(?:Vehicle|MotorVehicle|ElectricCar|DeliveryVan)\b/m, negate: true, message: "Keep all vehicle types package-private." }
    ],
    solution: `abstract class Vehicle {\n    private String registration;\n    private long baseRate;\n\n    public Vehicle(String registration, long baseRate) {\n        this.registration = registration;\n        this.baseRate = baseRate;\n    }\n\n    public abstract String getType();\n\n    public long dailyRate() {\n        return baseRate;\n    }\n\n    public final String quote() {\n        return registration + " " + getType() + " " + dailyRate();\n    }\n}\n\nabstract class MotorVehicle extends Vehicle {\n    private int engineCC;\n\n    public MotorVehicle(String registration, long baseRate, int engineCC) {\n        super(registration, baseRate);\n        this.engineCC = engineCC;\n    }\n\n    @Override\n    public long dailyRate() {\n        return super.dailyRate() + engineCC / 100;\n    }\n}\n\nclass ElectricCar extends MotorVehicle {\n    private int batteryKwh;\n\n    public ElectricCar(String registration, long baseRate, int engineCC, int batteryKwh) {\n        super(registration, baseRate, engineCC);\n        this.batteryKwh = batteryKwh;\n    }\n\n    @Override\n    public String getType() {\n        return "ELECTRIC";\n    }\n\n    @Override\n    public long dailyRate() {\n        return super.dailyRate() + batteryKwh * 3L;\n    }\n}\n\nclass DeliveryVan extends MotorVehicle {\n    private int cargoUnits;\n\n    public DeliveryVan(String registration, long baseRate, int engineCC, int cargoUnits) {\n        super(registration, baseRate, engineCC);\n        this.cargoUnits = cargoUnits;\n    }\n\n    @Override\n    public String getType() {\n        return "DELIVERY";\n    }\n\n    @Override\n    public long dailyRate() {\n        return super.dailyRate() + cargoUnits * 5L;\n    }\n}`
  },
  {
    id: "OOP-314", difficulty: "Medium", points: 100,
    topic: "Polymorphism", title: "Employee Payroll: Monthly Summary",
    tags: ["oop", "inheritance", "abstract-class", "overriding", "polymorphism"],
    prompt: "Create a payroll model where fixed-pay, shift, and sales staff calculate monthly earnings differently. The payroll report should process a mixed array through the shared employee type.",
    requirements: [
      "Create abstract package-private PayrollMember with private int id and private String name, a public constructor, public getters, abstract monthlyPay() and payType(), and final payslip().",
      "FixedPayMember extends PayrollMember and stores fixedPay plus allowance; monthlyPay() returns their sum and payType() returns \"FIXED\".",
      "ShiftPayMember extends PayrollMember and stores hourlyRate and hoursWorked. Pay straight time through 160 hours and double time for each additional hour; type is \"SHIFT\".",
      "SalesPayMember extends PayrollMember and stores sales and commissionBasisPoints. Pay is sales * commissionBasisPoints / 10000 using long integer arithmetic; type is \"SALES\".",
      "PayrollReport.total(PayrollMember[] members) returns the sum of monthlyPay() using polymorphic calls.",
      "Keep all top-level types package-private and override the shared methods publicly."
    ],
    constraints: [
      "Names are single words; all monetary inputs are non-negative.",
      "hoursWorked is at most 300, sales at most 1,000,000,000, and commissionBasisPoints is between 0 and 2,000."
    ],
    examples: [
      { input: 'new ShiftPayMember(52, "Kai", 100, 165).payslip()', output: "52 Kai SHIFT 17000" },
      { input: 'PayrollReport.total(mixedPayroll)', output: "70000" }
    ],
    hint: "Store mixed employees in a PayrollMember array. Avoid type checks in PayrollReport; call monthlyPay() on each member.",
    starter: `abstract class PayrollMember {\n    // Add shared identity, getters, and abstract pay methods.\n}\n\nclass FixedPayMember extends PayrollMember {\n    // Add fixed pay and allowance.\n}\n\nclass ShiftPayMember extends PayrollMember {\n    // Add hourly pay and overtime.\n}\n\nclass SalesPayMember extends PayrollMember {\n    // Add sales commission.\n}\n\nclass PayrollReport {\n    // Sum a PayrollMember array.\n}`,
    checks: [
      { test: /abstract\s+class\s+PayrollMember\b/, message: "Declare PayrollMember as an abstract base class." },
      { test: /private\s+int\s+id\s*;[\s\S]*private\s+String\s+name\s*;/, message: "Add private id and name fields to PayrollMember." },
      { test: /public\s+PayrollMember\s*\(\s*int\s+id\s*,\s*String\s+name\s*\)/, message: "Add the required PayrollMember constructor." },
      { test: /public\s+int\s+getId\s*\(\s*\)[\s\S]*public\s+String\s+getName\s*\(\s*\)/, message: "Add public getId() and getName() methods." },
      { test: /public\s+abstract\s+long\s+monthlyPay\s*\(\s*\)\s*;/, message: "Declare abstract long monthlyPay() in PayrollMember." },
      { test: /public\s+abstract\s+String\s+payType\s*\(\s*\)\s*;/, message: "Declare abstract String payType() in PayrollMember." },
      { test: /public\s+final\s+String\s+payslip\s*\(\s*\)[\s\S]*getId\s*\(\s*\)[\s\S]*getName\s*\(\s*\)[\s\S]*payType\s*\(\s*\)[\s\S]*monthlyPay\s*\(\s*\)/, message: "Build the final payslip from identity, dynamic type, and dynamic pay." },
      { test: /class\s+FixedPayMember\s+extends\s+PayrollMember/, message: "Make FixedPayMember extend PayrollMember." },
      { test: /private\s+long\s+fixedPay\s*;[\s\S]*private\s+long\s+allowance\s*;/, message: "Store fixedPay and allowance in FixedPayMember." },
      { test: /return\s+fixedPay\s*\+\s*allowance/, message: "Calculate fixed monthly pay as fixedPay plus allowance." },
      { test: /class\s+ShiftPayMember\s+extends\s+PayrollMember/, message: "Make ShiftPayMember extend PayrollMember." },
      { test: /private\s+long\s+hourlyRate\s*;[\s\S]*private\s+int\s+hoursWorked\s*;/, message: "Store hourlyRate and hoursWorked in ShiftPayMember." },
      { test: /hoursWorked\s*<=\s*160[\s\S]*hourlyRate\s*\*\s*160[\s\S]*hoursWorked\s*-\s*160[\s\S]*\*\s*2L/, message: "Pay straight time through 160 hours and double time beyond it." },
      { test: /class\s+SalesPayMember\s+extends\s+PayrollMember/, message: "Make SalesPayMember extend PayrollMember." },
      { test: /private\s+long\s+sales\s*;[\s\S]*private\s+int\s+commissionBasisPoints\s*;/, message: "Store sales and commissionBasisPoints in SalesPayMember." },
      { test: /sales\s*\*\s*commissionBasisPoints\s*\/\s*10000/, message: "Calculate commission with long integer arithmetic over 10000 basis points." },
      { test: /class\s+PayrollReport\b/, message: "Declare PayrollReport." },
      { test: /public\s+static\s+long\s+total\s*\(\s*PayrollMember\[\]\s+members\s*\)/, message: "Add the required PayrollReport.total(PayrollMember[]) method." },
      { test: /total\s*\([\s\S]*for\s*\([\s\S]*PayrollMember[\s\S]*monthlyPay\s*\(\s*\)/, message: "Sum pay through the PayrollMember type without checking concrete classes." },
      { test: /^\s*public\s+(?:abstract\s+)?class\s+(?:PayrollMember|FixedPayMember|ShiftPayMember|SalesPayMember|PayrollReport)\b/m, negate: true, message: "Keep all payroll types package-private." }
    ],
    solution: `abstract class PayrollMember {\n    private int id;\n    private String name;\n\n    public PayrollMember(int id, String name) {\n        this.id = id;\n        this.name = name;\n    }\n\n    public int getId() {\n        return id;\n    }\n\n    public String getName() {\n        return name;\n    }\n\n    public abstract long monthlyPay();\n    public abstract String payType();\n\n    public final String payslip() {\n        return getId() + " " + getName() + " " + payType() + " " + monthlyPay();\n    }\n}\n\nclass FixedPayMember extends PayrollMember {\n    private long fixedPay;\n    private long allowance;\n\n    public FixedPayMember(int id, String name, long fixedPay, long allowance) {\n        super(id, name);\n        this.fixedPay = fixedPay;\n        this.allowance = allowance;\n    }\n\n    public long monthlyPay() {\n        return fixedPay + allowance;\n    }\n\n    public String payType() {\n        return "FIXED";\n    }\n}\n\nclass ShiftPayMember extends PayrollMember {\n    private long hourlyRate;\n    private int hoursWorked;\n\n    public ShiftPayMember(int id, String name, long hourlyRate, int hoursWorked) {\n        super(id, name);\n        this.hourlyRate = hourlyRate;\n        this.hoursWorked = hoursWorked;\n    }\n\n    public long monthlyPay() {\n        if (hoursWorked <= 160) {\n            return hourlyRate * hoursWorked;\n        }\n        return hourlyRate * 160 + hourlyRate * (hoursWorked - 160) * 2L;\n    }\n\n    public String payType() {\n        return "SHIFT";\n    }\n}\n\nclass SalesPayMember extends PayrollMember {\n    private long sales;\n    private int commissionBasisPoints;\n\n    public SalesPayMember(int id, String name, long sales, int commissionBasisPoints) {\n        super(id, name);\n        this.sales = sales;\n        this.commissionBasisPoints = commissionBasisPoints;\n    }\n\n    public long monthlyPay() {\n        return sales * commissionBasisPoints / 10000;\n    }\n\n    public String payType() {\n        return "SALES";\n    }\n}\n\nclass PayrollReport {\n    public static long total(PayrollMember[] members) {\n        long total = 0;\n        for (PayrollMember member : members) {\n            total += member.monthlyPay();\n        }\n        return total;\n    }\n}`
  },
  {
    id: "OOP-315", difficulty: "Medium", points: 100,
    topic: "Polymorphism", title: "Student Rank List: Custom Sorting",
    tags: ["oop", "comparable", "collections", "custom-sorting"],
    prompt: "Rank a class roster by assessment score, with a deterministic tie-break on roll number. The ranking method should sort a copy so displaying ranks never reorders the caller's collection.",
    requirements: [
      "Create package-private RankStudent implementing Comparable<RankStudent>, with private rollNumber, name, and score fields, a public constructor, and public getters.",
      "compareTo() orders students by score descending; students with equal scores are ordered by rollNumber ascending.",
      "Create package-private RankBoard with public static format(List<RankStudent> students).",
      "RankBoard.format() sorts a new ArrayList copy and returns rows as rank:rollNumber:name:score, joined by |.",
      "Do not mutate the input list and keep all top-level types package-private."
    ],
    constraints: [
      "Roll numbers are unique non-negative integers; scores are in 0..100.",
      "Names contain no colon or vertical bar."
    ],
    examples: [
      { input: 'RankBoard.format(Arrays.asList(new RankStudent(9, "Bea", 91), new RankStudent(3, "Ash", 96), new RankStudent(5, "Cal", 91)))', output: "1:3:Ash:96|2:5:Cal:91|3:9:Bea:91" },
      { input: 'compare equal scores by roll number', output: "lower roll number ranks first" }
    ],
    hint: "Use Integer.compare rather than subtraction. Reverse only the score comparison, then compare roll numbers normally.",
    starter: `import java.util.ArrayList;\nimport java.util.Collections;\nimport java.util.List;\n\nclass RankStudent /* implement Comparable<RankStudent> */ {\n    // Add rollNumber, name, score, getters, and compareTo().\n}\n\nclass RankBoard {\n    // Add format(List<RankStudent>) and sort a copy.\n}`,
    checks: [
      { test: /class\s+RankStudent\s+implements\s+Comparable\s*<\s*RankStudent\s*>/, message: "Make RankStudent implement Comparable<RankStudent>." },
      { test: /private\s+int\s+rollNumber\s*;[\s\S]*private\s+String\s+name\s*;[\s\S]*private\s+int\s+score\s*;/, message: "Add private rollNumber, name, and score fields." },
      { test: /public\s+RankStudent\s*\(\s*int\s+rollNumber\s*,\s*String\s+name\s*,\s*int\s+score\s*\)/, message: "Add the required RankStudent constructor." },
      { test: /public\s+int\s+getRollNumber\s*\(\s*\)[\s\S]*public\s+String\s+getName\s*\(\s*\)[\s\S]*public\s+int\s+getScore\s*\(\s*\)/, message: "Add getters for the roll number, name, and score." },
      { test: /public\s+int\s+compareTo\s*\(\s*RankStudent\s+other\s*\)/, message: "Implement public compareTo(RankStudent other)." },
      { test: /compareTo\s*\([\s\S]*Integer\.compare\s*\(\s*other\.score\s*,\s*score\s*\)[\s\S]*Integer\.compare\s*\(\s*rollNumber\s*,\s*other\.rollNumber\s*\)/, message: "Sort scores descending and break ties with ascending roll number." },
      { test: /class\s+RankBoard\b/, message: "Declare RankBoard." },
      { test: /public\s+static\s+String\s+format\s*\(\s*List\s*<\s*RankStudent\s*>\s+students\s*\)/, message: "Add the required RankBoard.format(List<RankStudent>) method." },
      { test: /new\s+ArrayList\s*<\s*>\s*\(\s*students\s*\)/, message: "Sort a new ArrayList copy instead of changing the caller's list." },
      { test: /Collections\.sort\s*\(\s*[^)]*\)|\.sort\s*\(\s*\)/, message: "Sort the copied roster using RankStudent.compareTo()." },
      { test: /int\s+rank\s*=\s*i\s*\+\s*1[\s\S]*rank\s*\+\s*":"[\s\S]*getRollNumber\s*\(\s*\)[\s\S]*getName\s*\(\s*\)[\s\S]*getScore\s*\(\s*\)/, message: "Format each result as rank:rollNumber:name:score." },
      { test: /^\s*public\s+class\s+(?:RankStudent|RankBoard)\b/m, negate: true, message: "Keep RankStudent and RankBoard package-private." }
    ],
    solution: `import java.util.ArrayList;\nimport java.util.Collections;\nimport java.util.List;\n\nclass RankStudent implements Comparable<RankStudent> {\n    private int rollNumber;\n    private String name;\n    private int score;\n\n    public RankStudent(int rollNumber, String name, int score) {\n        this.rollNumber = rollNumber;\n        this.name = name;\n        this.score = score;\n    }\n\n    public int getRollNumber() {\n        return rollNumber;\n    }\n\n    public String getName() {\n        return name;\n    }\n\n    public int getScore() {\n        return score;\n    }\n\n    @Override\n    public int compareTo(RankStudent other) {\n        int scoreOrder = Integer.compare(other.score, score);\n        if (scoreOrder != 0) {\n            return scoreOrder;\n        }\n        return Integer.compare(rollNumber, other.rollNumber);\n    }\n}\n\nclass RankBoard {\n    public static String format(List<RankStudent> students) {\n        List<RankStudent> ordered = new ArrayList<>(students);\n        Collections.sort(ordered);\n        StringBuilder result = new StringBuilder();\n        for (int i = 0; i < ordered.size(); i++) {\n            RankStudent student = ordered.get(i);\n            if (i > 0) {\n                result.append("|");\n            }\n                int rank = i + 1;\n            result.append(rank + ":")\n                .append(student.getRollNumber()).append(":")\n                .append(student.getName()).append(":")\n                .append(student.getScore());\n        }\n        return result.toString();\n    }\n}`
  },
  {
    id: "OOP-316", difficulty: "Medium", points: 100,
    topic: "Exceptions", title: "Library Loans: Safe Checkout",
    tags: ["oop", "exceptions", "custom-exceptions", "encapsulation"],
    prompt: "Implement a small library loan desk. A loan must have a valid duration and an available copy; rejected checkouts should use meaningful checked exceptions and must not alter the inventory.",
    requirements: [
      "Create checked LibraryException with a public String-message constructor.",
      "Create InvalidLoanPeriodException extending LibraryException. Its constructor accepts days and reports the permitted 1..30-day range.",
      "Create NoCopiesAvailableException extending LibraryException. Its constructor accepts a title and identifies the unavailable book.",
      "Create package-private BookLoan with private title, totalCopies, and availableCopies fields. The constructor initializes both copy counts from its copies argument.",
      "borrow(int days) throws LibraryException. Validate the loan period first; for valid days, throw NoCopiesAvailableException when none remain, otherwise decrement available copies.",
      "returnCopy() restores at most one copy up to totalCopies; expose getAvailableCopies() and keep all top-level types package-private."
    ],
    constraints: [
      "The initial copy count is non-negative.",
      "Valid loan periods are from 1 through 30 inclusive."
    ],
    examples: [
      { input: 'new BookLoan("Dune", 2); borrow(14); getAvailableCopies()', output: "1" },
      { input: 'new BookLoan("CleanCode", 0); borrow(7)', output: "No copy available: CleanCode; copies remain 0" }
    ],
    hint: "Check days before checking inventory so invalid requests receive the same exception even when a title is out of stock.",
    starter: `class LibraryException /* extend Exception */ {\n    // Add a message constructor.\n}\n\nclass InvalidLoanPeriodException /* extend LibraryException */ {\n    // Add a days constructor.\n}\n\nclass NoCopiesAvailableException /* extend LibraryException */ {\n    // Add a title constructor.\n}\n\nclass BookLoan {\n    // Add inventory, borrow(), returnCopy(), and getAvailableCopies().\n}`,
    checks: [
      { test: /class\s+LibraryException\s+extends\s+Exception/, message: "Make LibraryException extend Exception." },
      { test: /public\s+LibraryException\s*\(\s*String\s+message\s*\)[\s\S]*?super\s*\(\s*message\s*\)/, message: "Forward the LibraryException message to its parent." },
      { test: /class\s+InvalidLoanPeriodException\s+extends\s+LibraryException/, message: "Make InvalidLoanPeriodException extend LibraryException." },
      { test: /public\s+InvalidLoanPeriodException\s*\(\s*int\s+days\s*\)[\s\S]*?"Loan period must be 1\.\.30 days: "\s*\+\s*days/, message: "Include the rejected duration in the invalid-period message." },
      { test: /class\s+NoCopiesAvailableException\s+extends\s+LibraryException/, message: "Make NoCopiesAvailableException extend LibraryException." },
      { test: /public\s+NoCopiesAvailableException\s*\(\s*String\s+title\s*\)[\s\S]*?"No copy available: "\s*\+\s*title/, message: "Identify the unavailable title in the no-copies message." },
      { test: /private\s+String\s+title\s*;[\s\S]*private\s+int\s+totalCopies\s*;[\s\S]*private\s+int\s+availableCopies\s*;/, message: "Keep title and both copy counts private in BookLoan." },
      { test: /public\s+BookLoan\s*\(\s*String\s+title\s*,\s*int\s+copies\s*\)[\s\S]*availableCopies\s*=\s*copies/, message: "Initialize available copies from the constructor argument." },
      { test: /public\s+void\s+borrow\s*\(\s*int\s+days\s*\)\s*throws\s+LibraryException/, message: "Declare borrow(int days) with the checked LibraryException." },
      { test: /borrow\s*\([\s\S]*?if\s*\(\s*days\s*<\s*1\s*\|\|\s*days\s*>\s*30\s*\)[\s\S]*?throw\s+new\s+InvalidLoanPeriodException\s*\(\s*days\s*\)[\s\S]*?if\s*\(\s*availableCopies\s*==\s*0\s*\)[\s\S]*?throw\s+new\s+NoCopiesAvailableException\s*\(\s*title\s*\)[\s\S]*?availableCopies\s*--/, message: "Check loan duration before inventory, then decrement only for a valid checkout." },
      { test: /public\s+void\s+returnCopy\s*\(\s*\)[\s\S]*availableCopies\s*<\s*totalCopies[\s\S]*availableCopies\s*\+\+/, message: "Restore no more than one copy, and never exceed totalCopies." },
      { test: /public\s+int\s+getAvailableCopies\s*\(\s*\)/, message: "Add getAvailableCopies() for checking the inventory." },
      { test: /^\s*public\s+class\s+(?:LibraryException|InvalidLoanPeriodException|NoCopiesAvailableException|BookLoan)\b/m, negate: true, message: "Keep all library types package-private." }
    ],
    solution: `class LibraryException extends Exception {\n    public LibraryException(String message) {\n        super(message);\n    }\n}\n\nclass InvalidLoanPeriodException extends LibraryException {\n    public InvalidLoanPeriodException(int days) {\n        super("Loan period must be 1..30 days: " + days);\n    }\n}\n\nclass NoCopiesAvailableException extends LibraryException {\n    public NoCopiesAvailableException(String title) {\n        super("No copy available: " + title);\n    }\n}\n\nclass BookLoan {\n    private String title;\n    private int totalCopies;\n    private int availableCopies;\n\n    public BookLoan(String title, int copies) {\n        this.title = title;\n        this.totalCopies = copies;\n        this.availableCopies = copies;\n    }\n\n    public void borrow(int days) throws LibraryException {\n        if (days < 1 || days > 30) {\n            throw new InvalidLoanPeriodException(days);\n        }\n        if (availableCopies == 0) {\n            throw new NoCopiesAvailableException(title);\n        }\n        availableCopies--;\n    }\n\n    public void returnCopy() {\n        if (availableCopies < totalCopies) {\n            availableCopies++;\n        }\n    }\n\n    public int getAvailableCopies() {\n        return availableCopies;\n    }\n}`
  }
];

const app = document.getElementById("app");
const storageKey = "oops-lab-progress-v1";
let progress = loadProgress();
let screen = "dashboard";
let activeQuestions = questions;
let activeCoding = coding;
let current = 0;
let practiceRunId = 0;
let answers = [];
let codeAnswers = coding.map((item) => item.starter);
let codeResults = [];
let codingTabs = [];
let codingSubmissions = [];
let codeSubmitted = [];
let codingRequirementResults = [];
let codingTestResults = [];
let codingStart = 0;
let reviewData = null;
let practiceOrigin = "dashboard";
let libraryFilters = { search: "", topic: "all", difficulty: "all" };

const topicInfo = [
  ["Inheritance", "▱", "Build parent-child relationships and use inherited behavior."],
  ["Interfaces", "◇", "Define contracts and implement multiple behaviors."],
  ["Exceptions", "!", "Handle errors, checked exceptions, and finally blocks."],
  ["Encapsulation", "▣", "Protect state and design clear public APIs."],
  ["Constructors", "↳", "Initialize objects and chain superclass constructors."],
  ["Polymorphism", "⌘", "Practice overriding, overloading, and dynamic dispatch."]
];

function loadProgress() {
  const empty = { attempts: 0, correct: 0, topics: {}, codingChecks: 0 };
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved || typeof saved !== "object") return empty;
    return {
      ...empty,
      ...saved,
      topics: saved.topics && typeof saved.topics === "object" ? saved.topics : {}
    };
  } catch {
    return empty;
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch (error) {
    console.error("Could not save practice progress locally.", error);
    const status = document.querySelector(".sync-state");
    if (status) status.innerHTML = '<span class="status-dot" style="background:#d66b61"></span><span>Could not save progress</span>';
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function setScreen(nextScreen) {
  screen = nextScreen;
  document.body.classList.toggle("coding-focus", screen === "exam" && current >= codingStart);
  const labels = {
    dashboard: "Overview",
    library: "Problem library",
    "mcq-library": "MCQ arena",
    "coding-library": "Coding lab",
    progress: "My progress",
    exam: "Practice session",
    review: "Answer review"
  };
  const header = document.getElementById("header-context");
  if (header) header.textContent = labels[screen] || "Overview";
  document.querySelectorAll(".nav-link").forEach((button) => {
    button.classList.toggle("active", button.dataset.screen === screen ||
      (screen === "exam" && button.dataset.screen === (practiceOrigin === "coding-library" ? "coding-library" : practiceOrigin === "mcq-library" ? "mcq-library" : "library")) ||
      (screen === "review" && button.dataset.screen === "progress"));
  });
}

function renderScreen(nextScreen) {
  setScreen(nextScreen);
  if (nextScreen === "dashboard") renderDashboard();
  else if (nextScreen === "library") renderLibrary("all");
  else if (nextScreen === "mcq-library") renderLibrary("mcq");
  else if (nextScreen === "coding-library") renderLibrary("coding");
  else if (nextScreen === "progress") renderProgress();
}

function renderDashboard() {
  const attemptedTopics = Object.keys(progress.topics).filter((topic) => progress.topics[topic] > 0).length;
  const topicCards = topicInfo.map(([name, icon, description]) => {
    const mcqCount = questions.filter((question) => question.topic === name).length;
    const codingCount = coding.filter((challenge) => challenge.topic === name).length;
    const count = `${mcqCount} MCQ${mcqCount === 1 ? "" : "s"} · ${codingCount} coding`;
    return `<button class="topic-card topic-button" data-topic="${escapeHtml(name)}">
      <span class="topic-top"><span class="topic-icon">${icon}</span><span class="topic-count">${count}</span></span>
      <h3>${escapeHtml(name)}</h3><p>${escapeHtml(description)}</p>
    </button>`;
  }).join("");
  app.innerHTML = `
    <section class="dashboard-hero">
      <div class="dashboard-hero-copy">
        <div class="eyebrow">YOUR JAVA OOPs PRACTICE SPACE</div>
        <h1>Understand the concept.<br>Own the code.</h1>
        <p>Build real exam confidence with original OOPs challenges, code-output MCQs, and explanations that show exactly why an answer works.</p>
        <div class="hero-actions"><button class="button button-primary" id="start-mock">Start a full practice set <span class="arrow">→</span></button><button class="button button-secondary" id="browse-problems">Browse problems</button></div>
      </div>
      <aside class="hero-aside"><div class="hero-aside-label">Made for practice</div><div class="hero-aside-value">${questions.length + coding.length} challenges</div><p>${questions.length} concept and code-tracing MCQs, plus ${coding.length} Java coding problems.</p></aside>
    </section>
    <section class="dashboard-stats" aria-label="Your progress">
      <div class="stat-card"><span class="stat-icon green">✓</span><div><span class="stat-value">${progress.correct}</span><div class="stat-label">MCQs correct</div></div></div>
      <div class="stat-card"><span class="stat-icon purple">◷</span><div><span class="stat-value">${progress.attempts}</span><div class="stat-label">Practice sessions</div></div></div>
      <div class="stat-card"><span class="stat-icon orange">&lt;/&gt;</span><div><span class="stat-value">${progress.codingChecks}</span><div class="stat-label">Coding checks</div></div></div>
      <div class="stat-card"><span class="stat-icon blue">◎</span><div><span class="stat-value">${attemptedTopics}<small style="font-size:11px;color:var(--muted)"> / 6</small></span><div class="stat-label">Topics practiced</div></div></div>
    </section>
    <div class="dashboard-columns">
      <div class="dashboard-main">
        <section>
          <div class="section-heading"><div><h2>Choose your practice</h2><p>Pick a format and focus on what you want to improve.</p></div></div>
          <div class="mode-grid">
            <button class="mode-card" id="start-mcq"><span class="mode-card-icon">◉</span><span><h3>MCQ arena</h3><p>Concept checks and code-output questions with reasoning after each set.</p></span><span class="mode-arrow">↗</span></button>
            <button class="mode-card purple-mode" id="start-coding"><span class="mode-card-icon">&lt;/&gt;</span><span><h3>Coding lab</h3><p>Write Java classes, interfaces, and exception flows; get structural feedback.</p></span><span class="mode-arrow">↗</span></button>
          </div>
        </section>
        <section>
          <div class="section-heading"><div><h2>Practice by concept</h2><p>Target a topic and mix its questions and coding challenges.</p></div><button class="text-link" id="all-topics">View all problems →</button></div>
          <div class="topic-grid">${topicCards}</div>
        </section>
        <section class="recent-card">
          <div class="section-heading"><div><h2>How your practice works</h2><p>Every attempt ends with useful feedback, not just a score.</p></div></div>
          <div class="recent-empty"><span>✳</span><div><strong>See what you know — and what to revisit.</strong><br>MCQs include the correct answer and explanation. Coding checks point out missing structure and never pretend to compile Java.</div></div>
        </section>
      </div>
      <aside class="dashboard-side">
        <section class="surface-card focus-card"><h3>Your topic snapshot</h3><p>Keep an eye on concepts you have practiced.</p>
          ${topicInfo.map(([name]) => {
            const count = progress.topics[name] || 0;
            const width = count ? Math.min(100, 25 + count * 15) : 0;
            return `<div class="focus-row"><span>${escapeHtml(name)}</span><div class="mini-progress"><i style="width:${width}%"></i></div><span>${count || "—"}</span></div>`;
          }).join("")}
        </section>
        <section class="surface-card daily-card"><div class="eyebrow">A GOOD PLACE TO START</div><h3>Trace the object, not just the reference.</h3><p>Dynamic dispatch is one of the most-tested OOP ideas. Try a short code-output set to sharpen it.</p><button class="button button-secondary button-small" id="start-polymorphism">Practice polymorphism <span class="arrow">→</span></button></section>
      </aside>
    </div>`;
  document.getElementById("start-mock").addEventListener("click", () => startPractice({ mode: "all" }));
  document.getElementById("browse-problems").addEventListener("click", () => renderScreen("library"));
  document.getElementById("all-topics").addEventListener("click", () => renderScreen("library"));
  document.getElementById("start-mcq").addEventListener("click", () => renderScreen("mcq-library"));
  document.getElementById("start-coding").addEventListener("click", () => renderScreen("coding-library"));
  document.getElementById("start-polymorphism").addEventListener("click", () => startPractice({ mode: "mcq", topic: "Polymorphism" }));
  document.querySelectorAll(".topic-button").forEach((button) => button.addEventListener("click", () => startPractice({ mode: "all", topic: button.dataset.topic })));
}

function startPractice({ mode = "all", topic = null, questionIndex = null, codingIndex = null } = {}) {
  practiceRunId += 1;
  practiceOrigin = screen === "exam" || screen === "review" ? "dashboard" : screen;
  activeQuestions = mode === "coding" ? [] : questions.filter((question, index) =>
    (!topic || question.topic === topic) && (questionIndex === null || questionIndex === index));
  activeCoding = mode === "mcq" ? [] : coding.filter((challenge, index) =>
    (!topic || challenge.topic === topic) && (codingIndex === null || codingIndex === index));
  answers = Array(activeQuestions.length).fill(null);
  codeAnswers = activeCoding.map((item) => item.starter);
  codeResults = Array(activeCoding.length).fill(null);
  codingTabs = Array(activeCoding.length).fill("description");
  codingSubmissions = activeCoding.map(() => []);
  codeSubmitted = Array(activeCoding.length).fill(false);
  codingRequirementResults = activeCoding.map(() => []);
  codingTestResults = Array(activeCoding.length).fill(null);
  codingStart = activeQuestions.length;
  current = 0;
  setScreen("exam");
  renderExam();
}

function renderExam() {
  const isCoding = current >= codingStart;
  document.body.classList.toggle("coding-focus", isCoding);
  const itemIndex = isCoding ? current - codingStart : current;
  const item = isCoding ? activeCoding[itemIndex] : activeQuestions[current];
  if (!item) return finishExam();
  const total = activeQuestions.length + activeCoding.length;
  const completed = current + 1;
  const navButtons = Array.from({ length: total }, (_, index) => `
    <button class="nav-number ${index === current ? "current" : ""} ${index < codingStart && answers[index] !== null ? "answered" : ""} ${index >= codingStart && codeResults[index - codingStart] ? "done" : ""}" data-index="${index}" aria-label="Go to question ${index + 1}" ${index === current ? 'aria-current="step"' : ""}>${index + 1}</button>`).join("");
  app.innerHTML = isCoding
    ? renderCodingSession(item, itemIndex, total, completed, navButtons)
    : `
      <div class="exam-header">
        <button class="back-link button-quiet" id="exit-exam">← &nbsp;Exit practice</button>
        <div class="exam-meta"><span>${activeQuestions.length} MCQs</span><span>·</span><span>${activeCoding.length} coding</span><span>·</span><span>~${Math.max(1, Math.round(total * 1.5))} min</span></div>
      </div>
      <div class="progress-track" aria-label="Question ${completed} of ${total}"><div class="progress-fill" style="width:${(completed / total) * 100}%"></div></div>
      <div class="question-layout">
        <section class="question-card">
          <div class="question-topline"><span class="tag">MULTIPLE CHOICE</span><span class="tag">${escapeHtml(item.topic)}</span>${item.difficulty ? `<span class="tag difficulty-tag">${escapeHtml(item.difficulty)}</span>` : ""}<span class="question-number">QUESTION ${completed} / ${total}</span></div>
          <h2>${escapeHtml(item.title)}</h2>
          ${renderMcq(item)}
          <div class="question-actions">
            <button class="button button-quiet button-small" id="previous" ${current === 0 ? "disabled" : ""}>← Previous</button>
            <button class="button button-primary button-small" id="next">${current === total - 1 ? "Finish practice" : "Next question"} <span class="arrow">→</span></button>
          </div>
        </section>
        <aside class="side-card">
          <h3>Question navigator</h3>
          <div class="navigator">${navButtons}</div>
          <div class="legend"><span><i class="legend-current"></i> Current</span><span><i class="legend-answered"></i> Answered</span></div>
          <div class="side-note">Your answers are reviewed together at the end, with explanations and coding feedback.</div>
        </aside>
      </div>`;
  document.getElementById("exit-exam").addEventListener("click", () => renderScreen(practiceOrigin));
  document.getElementById("previous").addEventListener("click", () => move(-1));
  document.getElementById("next").addEventListener("click", () => {
    if (current === total - 1) finishExam();
    else move(1);
  });
  document.querySelectorAll(".nav-number").forEach((button) => {
    button.addEventListener("click", () => { current = Number(button.dataset.index); renderExam(); });
  });
  if (!isCoding) {
    document.querySelectorAll(".option").forEach((button) => {
      button.addEventListener("click", () => {
        answers[current] = Number(button.dataset.option);
        renderExam();
      });
    });
  } else {
    document.querySelectorAll(".problem-tab").forEach((button) => {
      button.addEventListener("click", () => {
        codingTabs[itemIndex] = button.dataset.tab;
        renderExam();
      });
    });
    const editor = document.getElementById("code-answer");
    if (editor) setupCodeEditor(editor, item, itemIndex);
    const checkSolution = (submitted) => {
      const result = evaluateCode(itemIndex, codeAnswers[itemIndex]);
      codeResults[itemIndex] = result;
      codingRequirementResults[itemIndex] = evaluateRequirementCards(item, codeAnswers[itemIndex]);
      if (submitted) codeSubmitted[itemIndex] = true;
      const submission = {
        passed: result.passed,
        total: result.total,
        misses: result.misses,
        submitted,
        testStatus: submitted ? "running" : null,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };
      codingSubmissions[itemIndex].unshift(submission);
      renderExam();
      return submission;
    };
    const submitSolution = async () => {
      const requestRunId = practiceRunId;
      codingTestResults[itemIndex] = { status: "running" };
      const submission = checkSolution(true);
      try {
        const response = await fetch("/api/run-tests", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ challengeId: item.id, source: codeAnswers[itemIndex] })
        });
        const result = await response.json();
        if (requestRunId !== practiceRunId) return;
        if (!response.ok) {
          codingTestResults[itemIndex] = {
            status: "runner-error",
            message: result.error || `Local runner returned HTTP ${response.status}.`,
            showStartInstructions: false
          };
        } else {
          codingTestResults[itemIndex] = result;
        }
        const testResult = codingTestResults[itemIndex];
        submission.testStatus = testResult.status;
        submission.testTotal = testResult.cases ? testResult.cases.length : 0;
        submission.testPassed = testResult.cases ? testResult.cases.filter((testCase) => testCase.passed).length : 0;
        submission.testMessage = testResult.diagnostics || testResult.message || "";
      } catch (error) {
        if (requestRunId !== practiceRunId) return;
        codingTestResults[itemIndex] = {
          status: "runner-error",
          message: "Could not reach the local Java runner. Start the app with npm start and open http://127.0.0.1:4173.",
          showStartInstructions: true
        };
        submission.testStatus = "runner-error";
        submission.testMessage = codingTestResults[itemIndex].message;
      }
      if (screen === "exam" && current >= codingStart && current - codingStart === itemIndex) {
        renderExam();
      } else if (screen === "review") {
        reviewData.codePassed = countPassedCodingSolutions();
        renderReview();
      }
    };
    document.getElementById("check-code").addEventListener("click", () => checkSolution(false));
    document.getElementById("submit-code").addEventListener("click", submitSolution);
    document.getElementById("copy-code").addEventListener("click", copyCode);
    document.getElementById("auto-indent").addEventListener("click", () => {
      editor.value = autoIndentJava(editor.value);
      editor.focus();
      editor.setSelectionRange(editor.value.length, editor.value.length);
      editor.dispatchEvent(new Event("input", { bubbles: true }));
      setCursorPosition(editor, editor.value.length);
    });
    document.getElementById("reset-code").addEventListener("click", () => {
      if (!window.confirm("Reset your code to the starter template? Your current edits will be lost.")) return;
      codeAnswers[itemIndex] = item.starter;
      codeResults[itemIndex] = null;
      codeSubmitted[itemIndex] = false;
      codingRequirementResults[itemIndex] = [];
      codingTestResults[itemIndex] = null;
      renderExam();
    });
    if (editor) bindInstructionInteractions(editor, item, itemIndex);
  }
}

function renderCodingSession(item, itemIndex, total, completed, navButtons) {
  const progressPercent = Math.round(completed / total * 100);
  return `
    <section class="coding-session">
      <header class="coding-session-header">
        <div class="coding-session-brand">
          <button class="coding-exit" id="exit-exam" aria-label="Exit practice" title="Exit practice">←</button>
          <span class="coding-brand-mark">&lt;/&gt;</span>
          <span class="coding-brand-name">OOPs<span>Lab</span></span>
          <span class="coding-header-divider"></span>
          <span class="coding-session-label">Java practice</span>
        </div>
        <div class="coding-header-actions">
          <span class="coding-counter">QUESTION <strong>${completed}</strong> / ${total}</span>
          <button class="coding-step-button" id="previous" ${current === 0 ? "disabled" : ""} aria-label="Previous question">←</button>
          <button class="coding-step-button coding-step-next" id="next" aria-label="${current === total - 1 ? "Finish practice" : "Next question"}">${current === total - 1 ? "Finish" : "Next"} <span>→</span></button>
        </div>
      </header>
      <nav class="coding-question-nav" aria-label="Practice question navigation">
        <span class="coding-nav-label">QUESTIONS</span>
        <div class="coding-nav-scroll">${navButtons}</div>
        <span class="coding-nav-progress">${progressPercent}%</span>
      </nav>
      <div class="coding-progress-track" aria-label="Question ${completed} of ${total}"><i style="width:${progressPercent}%"></i></div>
      ${renderCodingQuestion(item, itemIndex)}
    </section>`;
}

function renderMcq(item) {
  return `${item.code ? `<pre class="code-block">${escapeHtml(item.code)}</pre>` : `<p class="muted" style="line-height:1.6">Choose the best answer.</p>`}
    <div class="options">${item.options.map((option, index) => `
      <button class="option ${answers[current] === index ? "selected" : ""}" data-option="${index}">
        <span class="option-letter">${String.fromCharCode(65 + index)}</span><span>${escapeHtml(option)}</span>
      </button>`).join("")}</div>`;
}

function renderCodingQuestion(item, itemIndex) {
  const result = codeResults[itemIndex];
  const testResult = codingTestResults[itemIndex];
  const isRunningTests = testResult && testResult.status === "running";
  const isHostedRunner = window.location.protocol === "https:";
  const requirementResults = codingRequirementResults[itemIndex] || [];
  const activeTab = codingTabs[itemIndex] || "description";
  const problemId = item.id || `OOP-${200 + itemIndex}`;
  const tags = item.tags || ["java", item.topic.toLowerCase()];
  const source = codeAnswers[itemIndex];
  const editorLines = source.split("\n");
  return `<div class="coding-workbench">
    <section class="problem-panel">
      <div class="problem-heading"><span class="problem-id">${escapeHtml(problemId)}</span><span class="difficulty-pill ${escapeHtml((item.difficulty || "Easy").toLowerCase())}">${escapeHtml(item.difficulty || "Easy")} · ${item.points || 20} pts</span></div>
      <div class="problem-tabs" role="tablist">
        <button class="problem-tab ${activeTab === "description" ? "active" : ""}" data-tab="description">Description</button>
        <button class="problem-tab ${activeTab === "submissions" ? "active" : ""}" data-tab="submissions">Submissions <span>${codingSubmissions[itemIndex].length || ""}</span></button>
      </div>
      <div class="problem-scroll">${activeTab === "description" ? renderProblemDescription(item, tags, problemId, itemIndex, requirementResults) : renderCodingSubmissions(itemIndex)}</div>
    </section>
    <section class="editor-panel">
      <div class="editor-toolbar">
        <span class="editor-language"><i></i><b>Java</b></span>
        <div class="editor-tools">
          <button class="editor-tool-button" id="copy-code">Copy code</button>
          <button class="editor-tool-button" id="auto-indent" ${isRunningTests ? "disabled" : ""}>Auto-indent</button>
          <button class="editor-tool-button" id="reset-code" ${isRunningTests ? "disabled" : ""}>Reset starter</button>
        </div>
      </div>
      <label class="sr-only" for="code-answer">Java solution</label>
      <div class="editor-code-frame">
        <div class="editor-gutter" aria-hidden="true"><div class="editor-gutter-lines" id="code-gutter">${editorLines.map((_, index) => `<span class="gutter-line ${index === 0 ? "active" : ""}">${index + 1}</span>`).join("")}</div></div>
        <div class="editor-code-surface">
          <pre class="editor-highlight" id="code-highlight" aria-hidden="true"><code>${highlightJava(source, 0)}</code></pre>
          <textarea class="text-editor" id="code-answer" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Java source code" ${isRunningTests ? "disabled" : ""}>${escapeHtml(source)}</textarea>
        </div>
      </div>
      ${result ? feedbackMarkup(result, item, codeSubmitted[itemIndex]) : ""}
      ${testResult ? renderCodingTestResults(testResult) : ""}
      <p class="runner-safety-note">${isHostedRunner ? "Submitted code is sent to Judge0 and executed in its sandbox." : "Submitted Java runs on this computer with your account permissions. Run only code you trust."}</p>
      <footer class="editor-statusbar">
        <div class="editor-status-left"><span class="editor-status-dot"></span><span id="cursor-position">Ln 1, Col 1</span><span class="editor-status-divider"></span><span class="editor-status-language">Java</span><span class="editor-disclaimer">${isHostedRunner ? "Judge0 sandbox" : "Local Java runner · not sandboxed"}</span></div>
        <div class="editor-actions">
          <button class="button button-secondary button-small" id="check-code">Check structure</button>
          <button class="button button-primary button-small" id="submit-code" ${isRunningTests ? "disabled" : ""}>${isRunningTests ? "Running tests…" : "Submit & run tests"}</button>
        </div>
      </footer>
    </section>
  </div>`;
}

function renderCodingTestResults(result) {
  if (result.status === "running") {
    return `<section class="runtime-results is-running" aria-live="polite"><h3>Compiling and running Java tests…</h3><p>Your code is being tested locally.</p></section>`;
  }
  if (result.status === "runner-error") {
    return `<section class="runtime-results has-error" aria-live="polite"><h3>${result.showStartInstructions ? "Local runner unavailable" : "Java runner error"}</h3><p>${escapeHtml(result.message)}</p>${result.showStartInstructions ? `<p>Start the app with <code>npm start</code>, then open <code>http://127.0.0.1:4173</code>.</p>` : ""}</section>`;
  }
  if (result.status === "compile-error") {
    return `<section class="runtime-results has-error" aria-live="polite"><h3>Compilation failed</h3><p>Test cases did not run because javac reported errors.</p><pre>${escapeHtml(result.diagnostics || "No compiler details were returned.")}</pre></section>`;
  }
  if (result.status !== "complete") {
    const title = result.status === "timeout" || result.status === "compile-timeout" ? "Test run timed out" : "Test run failed";
    return `<section class="runtime-results has-error" aria-live="polite"><h3>${title}</h3><p>${escapeHtml(result.diagnostics || result.message || "The local runner could not finish the tests.")}</p></section>`;
  }
  const passed = result.cases.filter((testCase) => testCase.passed).length;
  return `<section class="runtime-results" aria-live="polite">
    <div class="runtime-results-heading"><h3>Test results</h3><strong class="${passed === result.cases.length ? "all-passed" : "has-failures"}">${passed}/${result.cases.length} passed</strong></div>
    <div class="runtime-test-list">${result.cases.map((testCase) => `
      <article class="runtime-test-case ${testCase.passed ? "passed" : "failed"}">
        <div class="runtime-test-title"><strong>${escapeHtml(testCase.name)}</strong><span>${testCase.passed ? "Passed" : "Failed"}</span></div>
        <p><b>Input</b> <code>${escapeHtml(testCase.input)}</code></p>
        <p><b>Expected</b> <code>${escapeHtml(testCase.expected)}</code></p>
        <p><b>Actual</b> <code>${escapeHtml(testCase.actual)}</code></p>
      </article>`).join("")}</div>
  </section>`;
}

function renderProblemDescription(item, tags, problemId, itemIndex, requirementResults) {
  return `<div class="problem-description">
    <h3>${escapeHtml(problemId)} · ${escapeHtml(item.title)}</h3>
    <div class="problem-tags">${tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
    <div class="structure-callout"><strong>OOP practice · Java</strong><br>Check the class structure, inheritance, fields, constructors, and method signatures before reviewing behavior.</div>
    <p>${renderInlineCode(item.prompt, item)}</p>
    ${item.requirements ? `<h4>Required design</h4><ol class="requirement-list">${item.requirements.map((requirement, index) => {
      const status = requirementResults[index];
      return `<li class="requirement-list-item"><button class="requirement-step" type="button" data-requirement-index="${index}" aria-pressed="false">
        <span class="requirement-index">${String(index + 1).padStart(2, "0")}</span>
        <span class="requirement-copy">${renderInlineCode(requirement, item)}</span>
        <span class="requirement-indicator ${status ? status.passed ? "passed" : "needs-work" : ""}" aria-label="${status ? status.passed ? "Requirement checks passed" : "Requirement needs work" : "Not checked"}">${status ? status.passed ? "✓" : "⚠" : "↗"}</span>
      </button>${status && !status.passed ? `<span class="requirement-feedback">${status.misses.slice(0, 3).map(escapeHtml).join(" ")}</span>` : ""}</li>`;
    }).join("")}</ol>` : ""}
    ${item.constraints ? `<h4>Constraints</h4><ul>${item.constraints.map((constraint) => `<li>${renderInlineCode(constraint, item)}</li>`).join("")}</ul>` : ""}
    ${item.examples ? `<h4>Examples</h4>${item.examples.map((example, index) => `<div class="problem-example"><strong>Example ${index + 1}</strong><pre>Input: ${escapeHtml(example.input)}\nOutput: ${escapeHtml(example.output)}</pre></div>`).join("")}` : ""}
    <div class="hint-box"><strong>Hint</strong> &nbsp;${renderInlineCode(item.hint, item)}</div>
  </div>`;
}

function getKnownIdentifiers(item) {
  const known = new Set(["String", "Object", "Integer", "Long", "Boolean", "System", "IllegalArgumentException", "Exception"]);
  const source = (item.solution || item.starter || "").replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/.*|\/\*[\s\S]*?\*\//g, " ");
  const patterns = [
    /\b(?:class|interface|enum)\s+([A-Z_$][\w$]*)/g,
    /\b(?:private|protected|public)\s+(?:(?:static|final)\s+)*(?:[A-Z_$][\w$]*|int|long|boolean|double|float|char)\s+([a-z_$][\w$]*)/g,
    /\b(?:void|int|long|boolean|double|float|String|[A-Z_$][\w$]*)\s+([a-z_$][\w$]*)\s*\(/g,
    /\b(?:int|long|boolean|double|float|String)\s+([a-z_$][\w$]*)\b/g
  ];
  patterns.forEach((pattern) => {
    let match;
    while ((match = pattern.exec(source)) !== null) known.add(match[1]);
  });
  const keywords = new Set(["abstract", "assert", "boolean", "break", "byte", "case", "catch", "char", "class", "const", "continue", "default", "do", "double", "else", "enum", "extends", "final", "finally", "float", "for", "if", "implements", "import", "instanceof", "int", "interface", "long", "native", "new", "package", "private", "protected", "public", "return", "short", "static", "strictfp", "super", "switch", "synchronized", "this", "throw", "throws", "transient", "try", "void", "volatile", "while"]);
  (source.match(/\b[A-Za-z_$][\w$]*\b/g) || []).forEach((word) => {
    if (word.length > 1 && !keywords.has(word)) known.add(word);
  });
  return known;
}

function renderInlineCode(text, item) {
  const known = getKnownIdentifiers(item);
  return String(text).replace(/`([^`]+)`|([A-Za-z_$][\w$]*(?:\(\))?)/g, (match, explicit, word) => {
    const value = explicit || word;
    const identifier = value.replace(/\(\)$/, "");
    if (!explicit && !known.has(identifier)) return escapeHtml(match);
    return `<code class="inline-code" data-ident="${escapeHtml(identifier)}">${escapeHtml(value)}</code>`;
  });
}

function getRequirementIdentifiers(requirement, item) {
  const known = getKnownIdentifiers(item);
  const identifiers = new Set();
  String(requirement).replace(/`([^`]+)`/g, (_, value) => {
    identifiers.add(value.replace(/\(\)$/, ""));
    return _;
  });
  (String(requirement).match(/[A-Za-z_$][\w$]*/g) || []).forEach((word) => {
    if (known.has(word)) identifiers.add(word);
  });
  return identifiers;
}

function evaluateRequirementCards(item, source) {
  if (!item.requirements) return [];
  const known = getKnownIdentifiers(item);
  const solution = item.solution || "";
  const classNames = new Set(Array.from(solution.matchAll(/\b(?:class|interface|enum)\s+([A-Z_$][\w$]*)/g), (match) => match[1]));
  const methodNames = new Set(Array.from(solution.matchAll(/\b(?:void|int|long|boolean|double|float|String|[A-Z_$][\w$]*)\s+([a-z_$][\w$]*)\s*\(/g), (match) => match[1]));
  const fieldNames = new Set(Array.from(solution.matchAll(/\b(?:private|protected|public)\s+(?:(?:static|final)\s+)*(?:[A-Z_$][\w$]*|int|long|boolean|double|float|char)\s+([a-z_$][\w$]*)/g), (match) => match[1]));
  const requirementIdentifiers = item.requirements.map((requirement) => getRequirementIdentifiers(requirement, item));
  const buckets = item.requirements.map(() => []);
  item.checks.forEach((check) => {
    const found = check.negate ? !check.test.test(source) : check.test.test(source);
    const checkWords = new Set((`${check.message} ${check.test.source}`.match(/[A-Za-z_$][\w$]*/g) || []).filter((word) => known.has(word)));
    let bestIndex = -1;
    let bestScore = 0;
    const checkText = `${check.message} ${check.test.source}`.toLowerCase();
    const scopePhrases = ["top-level", "package-private", "checked exception", "custom exception"];
    let scopedIndex = -1;
    for (const phrase of scopePhrases) {
      scopedIndex = item.requirements.findIndex((requirement) => requirement.toLowerCase().includes(phrase) && checkText.includes(phrase));
      if (scopedIndex >= 0) break;
    }
    if (scopedIndex >= 0) {
      bestIndex = scopedIndex;
      bestScore = Number.POSITIVE_INFINITY;
    }
    requirementIdentifiers.forEach((identifiers, index) => {
      const score = Array.from(identifiers).reduce((total, identifier) => {
        if (!checkWords.has(identifier)) return total;
        const weight = methodNames.has(identifier) ? 5 : classNames.has(identifier) ? 4 : fieldNames.has(identifier) ? 3 : 1;
        return total + weight + (methodNames.has(identifier) ? 5 : 0);
      }, 0);
      if (score > bestScore) {
        bestScore = score;
        bestIndex = index;
      }
    });
    if (bestIndex >= 0) buckets[bestIndex].push({ found, message: check.message });
  });
  return buckets.map((bucket) => {
    if (!bucket.length) return { passed: false, misses: ["No direct structural check is mapped to this step; review it manually."] };
    const misses = bucket.filter((check) => !check.found).map((check) => check.message);
    return { passed: misses.length === 0, misses };
  });
}

function matchingBracketIndices(source, caret) {
  const pairs = { "(": ")", "[": "]", "{": "}" };
  const reversePairs = { ")": "(", "]": "[", "}": "{" };
  let index = caret < source.length && pairs[source[caret]] ? caret : caret - 1;
  const character = source[index];
  if (pairs[character]) {
    const close = pairs[character];
    let depth = 0;
    for (let cursor = index; cursor < source.length; cursor += 1) {
      if (source[cursor] === character) depth += 1;
      if (source[cursor] === close && --depth === 0) return new Set([index, cursor]);
    }
  } else if (reversePairs[character]) {
    const open = reversePairs[character];
    let depth = 0;
    for (let cursor = index; cursor >= 0; cursor -= 1) {
      if (source[cursor] === character) depth += 1;
      if (source[cursor] === open && --depth === 0) return new Set([cursor, index]);
    }
  }
  return new Set();
}

function highlightJavaLine(line, lineStart, identifiers, bracketIndexes) {
  const tokenPattern = /\/\/.*|\/\*.*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:abstract|assert|break|case|catch|class|continue|default|do|else|enum|extends|final|finally|for|if|implements|import|instanceof|interface|native|new|package|private|protected|public|return|static|super|switch|synchronized|this|throw|throws|try|void|volatile|while)\b|\b(?:String|Object|Integer|Long|Boolean|Character|System|IllegalArgumentException|Exception|RuntimeException)\b|\b(?:int|long|boolean|double|float|char|byte|short)\b|\b\d+(?:[lLfFdD])?\b|\b[A-Z_$][\w$]*\b/g;
  let output = "";
  let cursor = 0;
  let match;
  const appendEscaped = (value, offset) => {
    let markup = "";
    let absoluteIndex = offset;
    for (const character of value) {
      const escaped = escapeHtml(character);
      markup += bracketIndexes.has(absoluteIndex) ? `<span class="bracket-match">${escaped}</span>` : escaped;
      absoluteIndex += character.length;
    }
    return markup;
  };
  while ((match = tokenPattern.exec(line)) !== null) {
    output += appendEscaped(line.slice(cursor, match.index), lineStart + cursor);
    const token = match[0];
    let kind = "identifier";
    if (/^(\/\/|\/\*)/.test(token)) kind = "comment";
    else if (/^["']/.test(token)) kind = "string";
    else if (/^\d/.test(token)) kind = "number";
    else if (/^(?:abstract|assert|break|case|catch|class|continue|default|do|else|enum|extends|final|finally|for|if|implements|import|instanceof|interface|native|new|package|private|protected|public|return|static|super|switch|synchronized|this|throw|throws|try|void|volatile|while)$/.test(token)) kind = "keyword";
    else if (/^(?:String|Object|Integer|Long|Boolean|Character|System|IllegalArgumentException|Exception|RuntimeException|int|long|boolean|double|float|char|byte|short)$/.test(token) || /^[A-Z_$]/.test(token)) kind = "type";
    const highlighted = identifiers.has(token);
    const tokenHtml = appendEscaped(token, lineStart + match.index);
    output += `<span class="syntax-${kind}${highlighted ? " identifier-match" : ""}${kind === "comment" ? " syntax-comment" : ""}">${tokenHtml}</span>`;
    cursor = match.index + token.length;
  }
  output += appendEscaped(line.slice(cursor), lineStart + cursor);
  return output || " ";
}

function highlightJava(source, caret = 0, identifiers = new Set()) {
  const lines = source.split("\n");
  const activeLine = caret < 0 ? -1 : source.slice(0, caret).split("\n").length - 1;
  const bracketIndexes = caret < 0 ? new Set() : matchingBracketIndices(source, caret);
  let offset = 0;
  return lines.map((line, index) => {
    const lineMatchesTarget = Array.from(identifiers).some((identifier) => new RegExp(`\\b${escapeRegExp(identifier)}\\b`).test(line));
    const markup = `<span class="code-line${index === activeLine ? " active" : ""}${lineMatchesTarget ? " target-line" : ""}">${highlightJavaLine(line, offset, identifiers, bracketIndexes)}</span>`;
    offset += line.length + 1;
    return markup;
  }).join("");
}

function setCursorPosition(editor, position = editor.selectionStart) {
  const before = editor.value.slice(0, position);
  const lines = before.split("\n");
  const label = document.getElementById("cursor-position");
  if (label) label.textContent = `Ln ${lines.length}, Col ${lines[lines.length - 1].length + 1}`;
}

function updateEditorPresentation(editor, item, identifiers = new Set()) {
  const source = editor.value;
  const highlighted = document.getElementById("code-highlight");
  const gutter = document.getElementById("code-gutter");
  if (!highlighted || !gutter) return;
  const currentLine = source.slice(0, editor.selectionStart).split("\n").length - 1;
  highlighted.innerHTML = highlightJava(source, editor.selectionStart, identifiers);
  gutter.innerHTML = source.split("\n").map((_, index) => `<span class="gutter-line${index === currentLine ? " active" : ""}">${index + 1}</span>`).join("");
  highlighted.style.transform = `translate(${-editor.scrollLeft}px, ${-editor.scrollTop}px)`;
  gutter.style.transform = `translateY(${-editor.scrollTop}px)`;
  setCursorPosition(editor);
}

function setupCodeEditor(editor, item, itemIndex) {
  const sync = () => updateEditorPresentation(editor, item);
  editor.addEventListener("input", () => {
    codeAnswers[itemIndex] = editor.value;
    codeResults[itemIndex] = null;
    codeSubmitted[itemIndex] = false;
    codingTestResults[itemIndex] = null;
    const feedback = editor.parentElement.parentElement.parentElement.querySelector(".feedback-box");
    if (feedback) feedback.remove();
    sync();
  });
  editor.addEventListener("click", sync);
  editor.addEventListener("keyup", sync);
  editor.addEventListener("scroll", sync);
  editor.addEventListener("keydown", (event) => {
    const pairs = { "(": ")", "[": "]", "{": "}", "\"": "\"", "'": "'" };
    if (event.key === "Tab") {
      event.preventDefault();
      indentSelection(editor, event.shiftKey);
      editor.dispatchEvent(new Event("input", { bubbles: true }));
      return;
    }
    if (event.key === "Enter" && editor.selectionStart === editor.selectionEnd) {
      const before = editor.value[editor.selectionStart - 1];
      const after = editor.value[editor.selectionStart];
      if (pairs[before] && pairs[before] === after) {
        event.preventDefault();
        const lineStart = editor.value.lastIndexOf("\n", editor.selectionStart - 1) + 1;
        const baseIndent = (editor.value.slice(lineStart, editor.selectionStart).match(/^\s*/) || [""])[0];
        const indent = `${baseIndent}    `;
        editor.setRangeText(`\n${indent}\n${baseIndent}`, editor.selectionStart, editor.selectionEnd, "end");
        editor.setSelectionRange(lineStart + baseIndent.length + 1 + indent.length, lineStart + baseIndent.length + 1 + indent.length);
        editor.dispatchEvent(new Event("input", { bubbles: true }));
        return;
      }
    }
    if (pairs[event.key]) {
      if (editor.selectionStart === editor.selectionEnd && pairs[event.key] === editor.value[editor.selectionStart]) {
        event.preventDefault();
        editor.setSelectionRange(editor.selectionStart + 1, editor.selectionStart + 1);
        sync();
        return;
      }
      event.preventDefault();
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      const selected = editor.value.slice(start, end);
      const inserted = selected ? `${event.key}${selected}${pairs[event.key]}` : `${event.key}${pairs[event.key]}`;
      editor.setRangeText(inserted, start, end, "select");
      const innerStart = start + 1;
      const innerEnd = innerStart + selected.length;
      editor.setSelectionRange(innerStart, innerEnd);
      editor.dispatchEvent(new Event("input", { bubbles: true }));
    }
  });
  sync();
}

function indentSelection(editor, outdent) {
  const source = editor.value;
  const selectionStart = editor.selectionStart;
  const selectionEnd = editor.selectionEnd;
  if (!outdent && selectionStart === selectionEnd) {
    editor.setRangeText("    ", selectionStart, selectionEnd, "end");
    return;
  }
  if (outdent && selectionStart === selectionEnd) {
    const lineStart = source.lastIndexOf("\n", selectionStart - 1) + 1;
    const indentation = source.slice(lineStart).match(/^(?: {1,4}|\t)/);
    if (!indentation) return;
    const cursor = Math.max(lineStart, selectionStart - indentation[0].length);
    editor.setRangeText("", lineStart, lineStart + indentation[0].length, "end");
    editor.setSelectionRange(cursor, cursor);
    return;
  }
  const firstLineStart = source.lastIndexOf("\n", selectionStart - 1) + 1;
  const nextLineBreak = source.indexOf("\n", selectionEnd);
  const lastLineEnd = nextLineBreak === -1 ? source.length : nextLineBreak;
  const selectedLines = source.slice(firstLineStart, lastLineEnd).split("\n");
  let removedBeforeStart = 0;
  let removedBeforeEnd = 0;
  const editedLines = selectedLines.map((line, index) => {
    if (!outdent) return `    ${line}`;
    const indentation = line.match(/^(?: {1,4}|\t)/);
    const removed = indentation ? indentation[0].length : 0;
    if (firstLineStart + selectedLines.slice(0, index).join("\n").length + index < selectionStart) removedBeforeStart += removed;
    removedBeforeEnd += removed;
    return line.slice(removed);
  });
  const replacement = editedLines.join("\n");
  editor.setRangeText(replacement, firstLineStart, lastLineEnd, "select");
  if (outdent) {
    editor.setSelectionRange(Math.max(firstLineStart, selectionStart - removedBeforeStart), Math.max(firstLineStart, selectionEnd - removedBeforeEnd));
  }
}

function autoIndentJava(source) {
  let depth = 0;
  return source.split("\n").map((line) => {
    const trimmed = line.trim();
    if (!trimmed) return "";
    const code = trimmed.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/.*|\/\*.*?\*\//g, "");
    if (/^[})\]]/.test(trimmed)) depth = Math.max(0, depth - 1);
    const formatted = `${"    ".repeat(depth)}${trimmed}`;
    let braces = 0;
    for (const character of code) {
      if (character === "{") braces += 1;
      if (character === "}") braces -= 1;
    }
    depth = Math.max(0, depth + braces + (/^[})\]]/.test(trimmed) ? 1 : 0));
    return formatted;
  }).join("\n");
}

async function copyCode() {
  const editor = document.getElementById("code-answer");
  const button = document.getElementById("copy-code");
  if (!editor || !button) return;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(editor.value);
      } catch {
        copyTextFallback(editor.value);
      }
    } else {
      copyTextFallback(editor.value);
    }
    button.textContent = "Copied!";
    window.setTimeout(() => { if (button.isConnected) button.textContent = "Copy code"; }, 1400);
  } catch (error) {
    console.error("Could not copy Java source to the clipboard.", error);
    button.textContent = "Copy failed";
    button.title = "Clipboard access was denied or is unavailable.";
  }
}

function copyTextFallback(value) {
  const helper = document.createElement("textarea");
  helper.value = value;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.opacity = "0";
  document.body.appendChild(helper);
  helper.select();
  const copied = document.execCommand("copy");
  helper.remove();
  if (!copied) throw new Error("Clipboard copy is unavailable in this browser.");
}

function bindInstructionInteractions(editor, item, itemIndex) {
  const firstNeedsWork = (codingRequirementResults[itemIndex] || []).findIndex((status) => status && !status.passed);
  let pinnedRequirement = firstNeedsWork;
  let hoveredRequirement = -1;
  let hoveredIdentifier = null;
  const requirementButtons = Array.from(document.querySelectorAll(".requirement-step"));
  const showIdentifiers = (identifiers, requirementIndex = -1) => {
    requirementButtons.forEach((button, index) => {
      const selected = index === pinnedRequirement;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    updateEditorPresentation(editor, item, identifiers);
  };
  const restoreHighlight = () => {
    if (hoveredIdentifier) showIdentifiers(new Set([hoveredIdentifier]), hoveredRequirement);
    else if (pinnedRequirement >= 0) showIdentifiers(getRequirementIdentifiers(item.requirements[pinnedRequirement], item), pinnedRequirement);
    else if (hoveredRequirement >= 0) showIdentifiers(getRequirementIdentifiers(item.requirements[hoveredRequirement], item), hoveredRequirement);
    else showIdentifiers(new Set());
  };
  requirementButtons.forEach((button) => {
    const index = Number(button.dataset.requirementIndex);
    const identifiers = getRequirementIdentifiers(item.requirements[index], item);
    button.addEventListener("pointerenter", () => {
      hoveredRequirement = index;
      restoreHighlight();
    });
    button.addEventListener("pointerleave", () => {
      hoveredRequirement = -1;
      restoreHighlight();
    });
    button.addEventListener("click", () => {
      pinnedRequirement = pinnedRequirement === index ? -1 : index;
      restoreHighlight();
    });
  });
  document.querySelectorAll(".inline-code").forEach((code) => {
    const identifier = code.dataset.ident;
    code.addEventListener("pointerenter", () => {
      hoveredIdentifier = identifier;
      restoreHighlight();
    });
    code.addEventListener("pointerleave", () => {
      hoveredIdentifier = null;
      restoreHighlight();
    });
  });
  restoreHighlight();
}

function renderCodingSubmissions(itemIndex) {
  const submissions = codingSubmissions[itemIndex];
  if (!submissions.length) {
    return `<div class="empty-submissions"><span>◇</span><h3>No checks yet</h3><p>Run a structure check or submit your solution to see feedback here.</p></div>`;
  }
  return `<div class="submission-list"><h3>Your attempts</h3>${submissions.map((submission, index) => `
    <article class="submission-entry">
      <div><strong>Attempt ${submissions.length - index}</strong><span>${escapeHtml(submission.time)}</span></div>
      <p class="${submission.passed === submission.total ? "submission-good" : "submission-needs-work"}">${submission.submitted ? "Submitted" : "Structure check"} · ${submission.passed}/${submission.total} requirements found</p>
      ${submission.submitted ? `<p class="${submission.testStatus === "complete" && submission.testPassed === submission.testTotal ? "submission-good" : "submission-needs-work"}">${submission.testStatus === "complete" ? `${submission.testPassed}/${submission.testTotal} Java test cases passed` : submission.testStatus === "running" ? "Java tests are running" : submission.testMessage ? escapeHtml(submission.testMessage.slice(0, 600)) : "Java tests were not run"}</p>` : ""}
      ${submission.misses.length ? `<ul>${submission.misses.map((miss) => `<li>${escapeHtml(miss)}</li>`).join("")}</ul>` : `<p>All structural checks passed.</p>`}
    </article>`).join("")}</div>`;
}

function evaluateCode(index, source) {
  const checks = activeCoding[index].checks;
  const misses = checks.filter((check) => check.negate ? check.test.test(source) : !check.test.test(source)).map((check) => check.message);
  return { passed: checks.length - misses.length, total: checks.length, misses };
}

function feedbackMarkup(result, item, submitted) {
  const passed = result.misses.length === 0;
  return `<div class="feedback-box ${passed ? "success" : ""}"><h3>${submitted ? "Solution recorded for your review" : passed ? "Nice work — all key requirements found." : `${result.passed} of ${result.total} requirements found`}</h3>
    ${passed ? `<p style="margin:0">Your solution includes the key OOP structure this challenge is testing.</p>` : `<p style="margin:0">Review these points in your code:</p><ul>${result.misses.map((miss) => `<li>${escapeHtml(miss)}</li>`).join("")}</ul>`}
    <p style="margin:9px 0 0;color:#9eacbd;font-size:9px">These checks look for code patterns. Submit your solution to compile it and run the test cases locally.</p></div>`;
}

function move(direction) {
  current += direction;
  if (current >= activeQuestions.length + activeCoding.length) {
    finishExam();
  } else {
    renderExam();
  }
}

function finishExam() {
  setScreen("review");
  const correct = activeQuestions.reduce((count, question, index) => count + (answers[index] === question.answer ? 1 : 0), 0);
  const codePassed = countPassedCodingSolutions();
  progress.attempts += 1;
  progress.correct += correct;
  activeQuestions.forEach((question, index) => {
    if (answers[index] !== null) progress.topics[question.topic] = (progress.topics[question.topic] || 0) + 1;
  });
  progress.codingChecks += codeResults.filter(Boolean).length;
  activeCoding.forEach((challenge, index) => {
    if (codeSubmitted[index]) progress.topics[challenge.topic] = (progress.topics[challenge.topic] || 0) + 1;
  });
  saveProgress();
  reviewData = { correct, codePassed };
  renderReview();
}

function countPassedCodingSolutions() {
  return codeResults.reduce((count, result, index) => {
    if (!result || result.misses.length > 0) return count;
    if (!codeSubmitted[index]) return count + 1;
    const tests = codingTestResults[index];
    return tests && tests.status === "complete" && tests.cases.length > 0 && tests.cases.every((testCase) => testCase.passed)
      ? count + 1
      : count;
  }, 0);
}

function renderReview() {
  const { correct, codePassed } = reviewData;
  const percent = activeQuestions.length ? Math.round((correct / activeQuestions.length) * 100) : 0;
  app.innerHTML = `
    <div class="review-hero">
      <div class="eyebrow">PRACTICE COMPLETE</div>
      <h1>${activeQuestions.length === 0 ? "Coding set complete." : percent >= 75 ? "Great progress." : "A good start."}</h1>
      <p>Review each answer below to see what you got right and what to revisit.</p>
      <div class="score-row">${activeQuestions.length ? `<span class="score-pill">${correct} / ${activeQuestions.length} MCQs correct</span>` : ""}${activeCoding.length ? `<span class="score-pill">${codePassed} / ${activeCoding.length} coding checks passed</span>` : ""}</div>
    </div>
    ${activeQuestions.length ? `<div class="section-heading"><div><h2>Your MCQ review</h2><p>Compare your choice with the correct answer and the reasoning behind it.</p></div></div><div class="review-list">
      ${activeQuestions.map((question, index) => {
        const gotIt = answers[index] === question.answer;
        const given = answers[index] === null ? "Not answered" : question.options[answers[index]];
        return `<article class="review-card">
          <div class="review-heading"><h3>${index + 1}. ${escapeHtml(question.title)}</h3><span class="result-badge ${gotIt ? "good" : "bad"}">${gotIt ? "CORRECT" : "REVIEW"}</span></div>
          ${question.code ? `<pre class="review-code">${escapeHtml(question.code)}</pre>` : ""}
          <p class="review-explanation"><strong>Your answer:</strong> ${escapeHtml(given)}${answers[index] === null ? ` <span class="empty-answer">(no answer selected)</span>` : ""}<br><strong>Correct answer:</strong> ${escapeHtml(question.options[question.answer])}<br><strong>Why:</strong> ${escapeHtml(question.explanation)}</p>
        </article>`;
      }).join("")}</div>` : ""}
    ${activeCoding.length ? `<div class="section-heading" style="margin-top:20px"><div><h2>Your coding review</h2><p>Review structural feedback, Java test results, and a possible solution.</p></div></div><div class="review-list">
      ${activeCoding.map((item, index) => {
        const result = codeResults[index];
        const testResult = codingTestResults[index];
        const testsPassed = testResult && testResult.status === "complete" && testResult.cases.length > 0 && testResult.cases.every((testCase) => testCase.passed);
        const passed = result && result.misses.length === 0 && (!codeSubmitted[index] || testsPassed);
        return `<article class="review-card">
          <div class="review-heading"><h3>${activeQuestions.length + index + 1}. Coding: ${escapeHtml(item.title)}</h3><span class="result-badge ${passed ? "good" : "bad"}">${result ? `${result.passed}/${result.total} STRUCTURE` : "NOT CHECKED"}</span></div>
          <p class="review-explanation">${result && result.misses.length ? `<strong>Things to revisit:</strong><br>${result.misses.map((miss) => `• ${escapeHtml(miss)}`).join("<br>")}` : result ? "All the key requirements were found in your solution." : "You did not run the solution checker for this challenge."}</p>
          ${testResult ? renderCodingTestResults(testResult) : ""}
          <details style="margin-top:12px"><summary class="muted" style="cursor:pointer;font-size:12px">Show one possible solution</summary><pre class="review-code">${escapeHtml(item.solution)}</pre></details>
          <p style="margin:10px 0 0;color:var(--muted);font-size:9px">Structural checks look for code patterns. Java test runs execute locally and are not sandboxed.</p>
        </article>`;
      }).join("")}</div>` : ""}
    <div class="review-actions"><button class="button button-primary" id="try-again">Practice this set again <span class="arrow">↻</span></button><button class="button button-secondary" id="home-button">Back to overview</button></div>`;
  document.getElementById("try-again").addEventListener("click", () => startPractice({
    mode: activeQuestions.length && activeCoding.length ? "all" : activeQuestions.length ? "mcq" : "coding",
    questionIndex: activeQuestions.length === 1 ? questions.indexOf(activeQuestions[0]) : null,
    codingIndex: activeCoding.length === 1 ? coding.indexOf(activeCoding[0]) : null,
    topic: activeQuestions.length + activeCoding.length === 1 ? (activeQuestions[0] || activeCoding[0]).topic : null
  }));
  document.getElementById("home-button").addEventListener("click", () => renderScreen("dashboard"));
}

function renderLibrary(kind) {
  setScreen(kind === "mcq" ? "mcq-library" : kind === "coding" ? "coding-library" : "library");
  const title = kind === "mcq" ? "MCQ arena" : kind === "coding" ? "Coding lab" : "Problem library";
  const description = kind === "mcq"
    ? "Test your OOPs concepts and trace Java snippets, then review the reasoning behind every answer."
    : kind === "coding"
      ? "Practice Java class design, compile submissions locally, and review each test result alongside structural feedback."
      : "Search all the original Java OOPs practice questions and choose a focused set.";
  const currentFilters = kind === "all" ? libraryFilters : { search: "", topic: "all", difficulty: "all" };
  app.innerHTML = `
    <div class="page-intro"><div><div class="eyebrow">PRACTICE LIBRARY</div><h1>${title}</h1><p>${description}</p></div>
      <div class="intro-actions">${kind === "coding" ? `<button class="button button-primary button-small" id="start-coding-set">Start coding set <span class="arrow">→</span></button>` : ""}${kind !== "mcq" ? `<button class="button button-secondary button-small" id="library-mcqs">MCQ arena</button>` : ""}${kind !== "coding" ? `<button class="button button-secondary button-small" id="library-coding">Coding lab</button>` : ""}</div>
    </div>
    <section class="library-toolbar" aria-label="Filter practice problems">
      <label class="search-field"><span>⌕</span><input id="library-search" type="search" value="${escapeHtml(currentFilters.search)}" placeholder="Search title, topic, or concept..." aria-label="Search problems"></label>
      <select class="filter-select" id="topic-filter" aria-label="Filter by topic"><option value="all">All topics</option>${topicInfo.map(([name]) => `<option value="${escapeHtml(name)}" ${currentFilters.topic === name ? "selected" : ""}>${escapeHtml(name)}</option>`).join("")}</select>
      <select class="filter-select" id="difficulty-filter" aria-label="Filter by difficulty"><option value="all">All levels</option><option value="Easy" ${currentFilters.difficulty === "Easy" ? "selected" : ""}>Easy</option><option value="Medium" ${currentFilters.difficulty === "Medium" ? "selected" : ""}>Medium</option><option value="Hard" ${currentFilters.difficulty === "Hard" ? "selected" : ""}>Hard</option></select>
    </section>
    <p class="result-count" id="result-count"></p><section class="library-grid" id="library-results"></section>`;
  if (kind !== "mcq") document.getElementById("library-mcqs").addEventListener("click", () => renderScreen("mcq-library"));
  if (kind !== "coding") document.getElementById("library-coding").addEventListener("click", () => renderScreen("coding-library"));
  if (kind === "coding") document.getElementById("start-coding-set").addEventListener("click", () => startPractice({ mode: "coding" }));
  const search = document.getElementById("library-search");
  const topicSelect = document.getElementById("topic-filter");
  const difficultySelect = document.getElementById("difficulty-filter");
  const refresh = () => {
    const filters = { search: search.value.trim().toLowerCase(), topic: topicSelect.value, difficulty: difficultySelect.value };
    if (kind === "all") libraryFilters = filters;
    const mcqItems = kind === "coding" ? [] : questions.map((item, index) => ({ item, index, type: "mcq" }));
    const codeItems = kind === "mcq" ? [] : coding.map((item, index) => ({ item, index, type: "coding" }));
    const results = [...mcqItems, ...codeItems].filter(({ item }) => {
      const text = `${item.title} ${item.topic} ${item.prompt || ""} ${item.code || ""} ${(item.options || []).join(" ")} ${(item.tags || []).join(" ")}`.toLowerCase();
      const difficulty = item.difficulty || "Easy";
      return (!filters.search || text.includes(filters.search)) &&
        (filters.topic === "all" || item.topic === filters.topic) &&
        (filters.difficulty === "all" || difficulty === filters.difficulty);
    });
    document.getElementById("result-count").textContent = `${results.length} ${results.length === 1 ? "problem" : "problems"} · ${questions.length} MCQs · ${coding.length} coding challenges`;
    const resultsEl = document.getElementById("library-results");
    resultsEl.innerHTML = results.length ? results.map(({ item, index, type }) => {
      const isCode = type === "coding";
      const difficulty = item.difficulty || "Easy";
      return `<article class="library-card">
        <div class="library-card-top"><span class="tag ${isCode ? "code-tag" : ""}">${isCode ? "CODING" : item.code ? "CODE OUTPUT" : "MCQ"}</span><span class="pill ${difficulty.toLowerCase()}">${escapeHtml(difficulty)}</span></div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(isCode ? item.prompt : item.explanation)}</p>
        ${isCode && item.starter ? `<div class="library-code-preview-card"><div class="code-preview-meta"><span><i></i>Java</span><span>${item.starter.split("\n").length} lines</span></div><pre class="library-code-preview"><code>${highlightJava(item.starter, -1)}</code></pre></div>` : ""}
        <div class="library-card-footer"><div class="library-metadata"><span class="pill topic">${escapeHtml(item.topic)}</span>${isCode ? `<span class="pill">${item.points || 20} pts</span>` : `<span class="pill">${item.code ? "Trace output" : "Concepts"}</span>`}</div>
          <button class="button button-primary button-small" data-practice-type="${type}" data-practice-index="${index}">${isCode ? "Open challenge" : "Practice"} <span class="arrow">→</span></button>
        </div>
      </article>`;
    }).join("") : `<div class="empty-state" style="grid-column:1/-1"><strong>No matching problems</strong>Try a different search or clear one of the filters.</div>`;
    resultsEl.querySelectorAll("[data-practice-type]").forEach((button) => button.addEventListener("click", () => {
      const itemIndex = Number(button.dataset.practiceIndex);
      if (button.dataset.practiceType === "mcq") startPractice({ mode: "mcq", questionIndex: itemIndex });
      else startPractice({ mode: "coding", codingIndex: itemIndex });
    }));
  };
  search.addEventListener("input", refresh);
  topicSelect.addEventListener("change", refresh);
  difficultySelect.addEventListener("change", refresh);
  refresh();
}

function renderProgress() {
  setScreen("progress");
  const topicRows = topicInfo.map(([name]) => {
    const practiced = progress.topics[name] || 0;
    const total = questions.filter((question) => question.topic === name).length + coding.filter((challenge) => challenge.topic === name).length;
    const width = total ? Math.min(100, Math.round(practiced / total * 100)) : 0;
    return `<div class="progress-topic-row"><strong>${escapeHtml(name)}</strong><div><div class="mini-progress"><i style="width:${width}%"></i></div></div><span>${practiced} practiced</span></div>`;
  }).join("");
  app.innerHTML = `
    <div class="page-intro"><div><div class="eyebrow">YOUR LEARNING JOURNEY</div><h1>My progress</h1><p>A personal snapshot of your Java OOPs practice, saved only on this device.</p></div><button class="button button-primary button-small" id="progress-practice">Continue practicing <span class="arrow">→</span></button></div>
    <div class="progress-overview">
      <section class="progress-panel"><h3>MCQs answered correctly</h3><strong>${progress.correct}</strong><p>Across ${progress.attempts} completed practice set${progress.attempts === 1 ? "" : "s"}.</p></section>
      <section class="progress-panel"><h3>Practice sessions</h3><strong>${progress.attempts}</strong><p>Finish a focused set or full mock to record a session.</p></section>
      <section class="progress-panel"><h3>Coding checks</h3><strong>${progress.codingChecks}</strong><p>Structural checks run in the coding lab.</p></section>
    </div>
    <section class="surface-card"><div class="section-heading"><div><h2>Topics practiced</h2><p>Counts include answered MCQs and coding checks submitted for review.</p></div></div><div class="progress-topic-list">${topicRows}</div></section>`;
  document.getElementById("progress-practice").addEventListener("click", () => renderScreen("library"));
}

document.querySelectorAll(".nav-link").forEach((button) => {
  button.addEventListener("click", () => renderScreen(button.dataset.screen));
});
document.getElementById("brand-home").addEventListener("click", (event) => {
  event.preventDefault();
  renderScreen("dashboard");
});
document.getElementById("library-count").textContent = String(questions.length + coding.length);
renderScreen("dashboard");
