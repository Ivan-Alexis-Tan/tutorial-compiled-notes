import { useParams } from "react-router-dom"
import GuideContentContainer from "../../../components/GuideContentContainer"
import SummaryTable, { mapComponent, useSummaryTable } from "../../../components/SummaryTable"

export default function PythonBasic1TypeChecking() {
    const { id } = useParams()
    const { tableStates } = useSummaryTable({
        colnames: ["Strategy", "Description"],
        mappedData: mapTypeCheckGuides,
    })

    return (
        <GuideContentContainer>
            <h1 className="mb-5">Type Checking</h1>
            
            <SummaryTable 
                tableStates={tableStates}
                tableTitle={""} 
            />
        </GuideContentContainer>
    )
}

const TypeAliasesAndTuples = () => {
    return (
        <div className="[&>div]:mb-5">
            <h2>Type Aliases and Tuples</h2>

            <div>
                <ul>
                    <li>Basically just creating a new name for an existing type.</li>
                    <li>Does not prevent mixups if a value with the same type is passed in on accident.</li>
                    <li>To avoid mixups, use <code>NewType</code> from <code>typing</code> library instead</li>
                </ul>
            </div>

            <div>
                <p><strong>Example:</strong></p>
                <p>Function output type is getting too long.</p>
                <pre><code>
{`</> Python
def create_user(
    first_name: str, 
    last_name: str, 
    age: int | None = None
) -> dict[str, str | int | None]:
    emai = f"first_name.lower()}_{last_name.lower()}@example.com"

    return {
        "first_name": first_name,
        "last_name": last_name,
        "email": email,
        "age": age,
    }
`}
                </code></pre>

                <p>Alias the output type instead:</p>
                <pre><code>
{`</> Python
type User = dict[str, str | int | None]

def create_user(
    first_name: str, 
    last_name: str, 
    age: int | None = None
) -> User:
    emai = f"first_name.lower()}_{last_name.lower()}@example.com"

    return {
        "first_name": first_name,
        "last_name": last_name,
        "email": email,
        "age": age,
    }
`}
                </code></pre>
            </div>
        </div>
    )
}

const NewType = () => {
    return (
        <div>
            <h2><code>NewType</code></h2>
            <ul>
                <li>Avoid mixups of types.</li>
            </ul>
            <div>
                <p><strong>Example:</strong></p>
                <p>Mixed up types of <code>RGB</code> and <code>HSL</code>.</p>

                <pre><code>
{`</> Python
type RGB = tuple[int, int, int]
type HSL = tuple[int, int, int]
type User = dict[str, str | int | RGB | None]

def create_user(
    first_name: str, 
    last_name: str, 
    age: int | None = None,
    fav_color: RGB | None = None,
) -> User:
    emai = f"first_name.lower()}_{last_name.lower()}@example.com"

    return {
        "first_name": first_name,
        "last_name": last_name,
        "email": email,
        "age": age,
        "fav_color": fav_color,
    }

user1 = create_user("Corey", "Schafer", age=38, fav_color=(109, 123, 134))  # With RGB color value
user2 = create_user("John", "Doe", fav_color=(206, 10, 48))                 # With HSL color value

print(user1)    # {'first_name': "Corey", "last_name": "Schafer", ..., "fav_color": (109, 123, 134)}
print(user2)    # {'first_name': "John", "last_name": "Doe", ..., "fav_color": (206, 10, 48)}
`}
                </code></pre>
                
                <p>Python can't detect that there's a mixup of types.</p>
                <p><strong>Solution:</strong> create a <code>NewType</code></p>
            
                <pre><code>
{`</> Python
from typing import NewType

RGB = NewType("RGB", tuple[int, int, int])
HSL = NewType("HSL", tuple[int, int, int])

type User = dict[str, str | int | RGB | None]

def create_user(
    first_name: str, 
    last_name: str, 
    age: int | None = None,
    fav_color: RGB | None = None,
) -> User:
    emai = f"first_name.lower()}_{last_name.lower()}@example.com"

    return {
        "first_name": first_name,
        "last_name": last_name,
        "email": email,
        "age": age,
        "fav_color": fav_color,
    }

user1 = create_user("Corey", "Schafer", age=38, fav_color=(109, 123, 134))  # With RGB color value
user2 = create_user("John", "Doe", fav_color=(206, 10, 48))                 # With HSL color value

print(user1)    # {'first_name': "Corey", "last_name": "Schafer", ..., "fav_color": (109, 123, 134)}
print(user2)    # {'first_name': "John", "last_name": "Doe", ..., "fav_color": (206, 10, 48)}
`}
                </code></pre>

                <p>Now python will warn something similar to:</p>
                <div className="ml-5 italic">Argument "fav_color" to "create_user" has incompatible type "tuple[int, int, int]"; expected "RGB | None"</div>
                
                <p>Now, devs need to be explicit to determine the type and satisfy the warning.</p>
                <pre><code>
{`</> Python
user1 = create_user(
    "Corey", 
    "Schafer", 
    age=38, 
    fav_color=RGB((109, 123, 134))
)
user2 = create_user(
    "John", 
    "Doe", 
    fav_color=RGB((206, 10, 48))
)
`}
                </code></pre>
            </div>
        </div>
    )
}

const TypedDict = () => {
    return (
        <div className="[&>div]:mb-5">
            <h2><code>TypedDict</code></h2>
            <ul>
                <li>Allows to construct static type hints to dictionaries with a fixed set of string keys and per-key value types.</li>
            </ul>

            <div>
                <p><strong>Example:</strong></p>
                <p>The type <code>User</code> can't detect if something happens changes in <code>create_user()</code></p>
                <pre><code>
{`</> Python
from typing import NewType

RGB = NewType("RGB", tuple[int, int, int])
HSL = NewType("HSL", tuple[int, int, int])

type User = dict[str, str | int | RGB | None]   # Age should be int

def create_user(
    first_name: str, 
    last_name: str, 
    age: int | None = None,
    fav_color: RGB | None = None,
) -> User:
    emai = f"first_name.lower()}_{last_name.lower()}@example.com"

    str_age = str(age)              # Casts age into string instead of integer

    return {
        "first_name": first_name,
        "last_name": last_name,
        "email": email,
        "age": str_age,             # Used the type casted string age instead of integer
        "fav_color": fav_color,
    }

user1 = create_user("Corey", "Schafer", age=38, fav_color=(109, 123, 134))  # With RGB color value
user2 = create_user("John", "Doe", fav_color=(206, 10, 48))                 # With HSL color value

print(user1)    # {'first_name': "Corey", "last_name": "Schafer", ..., "fav_color": (109, 123, 134)}
print(user2)    # {'first_name': "John", "last_name": "Doe", ..., "fav_color": (206, 10, 48)}
`}
                </code></pre>
                <ul>
                    <li>Type <code>User</code> hints that dict values should be str, int, RGB, or none.</li>
                    <li>This could indicate that age must be an int type, although it could also be a string type.</li>
                    <li>Python can't detect these specificity, that's why using <code>TypedDict</code> is more deterministic.</li>
                </ul>
            
                <pre><code>
{`</> Python
from typing import NewType, TypedDict

RGB = NewType("RGB", tuple[int, int, int])
HSL = NewType("HSL", tuple[int, int, int])

class User(TypedDict):
    first_name: str
    last_name: str
    email: str
    age: int | None
    fav_color: RGB | None


def create_user(
    first_name: str, 
    last_name: str, 
    age: int | None = None,
    fav_color: RGB | None = None,
) -> User:
    emai = f"first_name.lower()}_{last_name.lower()}@example.com"

    str_age = str(age)              # Casts age into string instead of integer

    return {
        "first_name": first_name,
        "last_name": last_name,
        "email": email,
        "age": str_age,             # Used the type casted string age instead of integer
        "fav_color": fav_color,
    }
`}
                </code></pre>
                <p>Now a type checker library will warn you something similar:</p>
                <div className="ml-5 italic">Incompatible types (expression has type "str", TypedDict item "age" has type "int | None")</div>
            </div>

            <div>
                <h3>Key behaviors & limits</h3>
                <ul>
                    <li><strong>Required vs. optional keys:</strong> All keys are required by default; <code>total=False</code> makes all keys optional, and <code>Required</code> / <code>NotRequired</code> let you mix them per key.</li>
                    <li><strong>Not a <code>dict</code> subclass at type-check time:</strong> It's structurally compatible with <code>Mapping[str, object]</code>, not automatically interchangeable with <code>dict[str, VT]</code>, and shouldn't be used with <code>isinstance()</code>.</li>
                    <li><strong>Extra keys & read-only controls:</strong> Typing specs support inheritance and modern extensions like <code>ReadOnly</code>, closed dicts (<code>closed=True</code>), and extra-item definitions.</li>
                    <li><strong>No runtime validation:</strong> For untrusted API payloads or user input that need actual parsing/validation at runtime, use something like Pydantic; if you want dot-notation objects and methods, use a <code>@dataclass</code> or class.</li>
                </ul>
            </div>
        </div>
    )
}

const Dataclass = () => {
    return (
        <div>
            <h2>Dataclass</h2>

            <ul>
                <li>A Python decorator that turns a regular class into a cleaner container for structured data.</li>
                <li>decorator: <code>@dataclass</code> from the built-in <code>dataclasses</code> module</li>
                <li>Auto-generating boilerplate methods like <code>__init__()</code>, <code>__repr__()</code>, and <code>__eq__()</code>.</li>
            </ul>

            <div>
                <p><strong>Quick Example:</strong></p>
                <pre><code>
{`</> Python
from dataclasses import dataclass

@dataclass
class Point:
    x: float
    y: float
    label: str = "origin"

p1 = Point(1.0, 2.0)
p2 = Point(1.0, 2.0)

print(p1)           # Point(x=1.0, y=2.0, label='origin')
print(p1 == p2)     # True (compares field values, not object identity)
`}
                </code></pre>
            </div>

            <div>
                <h3>Why Use It:</h3>
                <ul>
                    <li><strong>Less boilerplate:</strong> You declare fields with type hints instead of manually wiring constructors and string formatting.</li>
                    <li><strong>Still a real class:</strong> You can add normal methods, properties, class methods, and <code>__post_init__()</code> validation logic.</li>
                    <li><strong>Handy options:</strong></li>

                    <ul>
                        <li><code>frozen=True</code> blocks attribute reassignment (raising <code>FrozenInstanceError</code>), though nested mutable objects like lists can still be mutated.</li>
                        <li><code>order=True</code> adds <code>{`<`}</code>, <code>{`<=`}</code>, <code>{`>`}</code>, and <code>{`>=`}</code> comparisons based on field order.</li>
                        <li><code>slots=True</code> cuts memory overhead and speeds up attribute access by dropping per-instance <code>__dict__</code> (at the cost of dynamic attributes).</li>
                        <li><code>field(default_factory=...)</code> gives each instance its own mutable default (like a fresh <code>list</code>), avoiding shared-default bugs.</li>
                        <li>Helpers like <code>asdict()</code>, <code>astuple()</code>, and <code>replace()</code> make conversion and copying straightforward.</li>
                    </ul>
                </ul>
            </div>

            <div>
                <h3>Example Usage:</h3>
                <pre><code>
{`</> Python
from typing import NewType
from dataclasses import dataclass

RGB = NewType("RGB", tuple[int, int, int])
HSL = NewType("HSL", tuple[int, int, int])

@dataclass
class User:
    first_name: str
    last_name: str
    email: str
    age: int | None = None
    fav_color: RGB | None = None


def create_user(
    first_name: str, 
    last_name: str, 
    age: int | None = None,
    fav_color: RGB | None = None,
) -> User:
    emai = f"first_name.lower()}_{last_name.lower()}@example.com"

    str_age = str(age)              # Casts age into string instead of integer

    return User(
        first_name=first_name,
        last_name=last_name,
        email=email,
        age=str_age,                # (Warning) Used the type casted string age instead of integer
        fav_color=fav_color,
    )
`}
                </code></pre>
            </div>
        </div>
    )
}

const mapTypeCheckGuides = {
    1: mapComponent("Type Aliases", <TypeAliasesAndTuples/>, "Allows aliases on types."),
    2: mapComponent(<code>NewType</code>, <NewType/>, "Avoids mixups of types."),
    3: mapComponent(<code>TypedDict</code>, <TypedDict/>, "Constructs static type hints to dictionaries with fixed string keys."),
    4: mapComponent("Dataclass", <Dataclass/>, "Auto-generates a class boilerplate methods of a simple class."),
}