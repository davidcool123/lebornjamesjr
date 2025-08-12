import { useState } from 'react';

function ToggleViewer() {
    const [isVisible, setIsVisible] = useState(true);

    const toggle = () => setIsVisible(prev => !prev);

    const divStyle = {
        textAlign: "center",
        marginTop: "2rem"
    };

    const innerDivStyle = {
        marginTop: "1rem",
        padding: "1rem",
        border: "1px solid #ccc"
    };

    return (
        <div style={divStyle}>
            {}
            <button onClick={toggle}>
                {isVisible ? "Hide Message" : "Show Message"}
            </button>

            {/* TODO:  Not really a todo, but a note.  This is the short-circuit way to render from previous lesson.
                This will only render the stuff in () if isVisible is true. */}
            {isVisible && (
                <div style={innerDivStyle}>
                    <p>This message is conditionally rendered.</p>
                </div>
            )}
        </div>
    );
}

function App() {
    return (
        <div>
            {/* TODO: make an h1 component with inner text Toggle App Viewer
                TODO: add a ToggleViewer component here. */}
            <h1>Toggle App Viewer</h1>
            <ToggleViewer />
        </div>
    );
}

export default App;