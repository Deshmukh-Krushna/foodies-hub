import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";
import { SketchPicker } from "react-color";
import "./settings.css";

export default function Settings() {
  const { changeThemeColor } = useContext(ThemeContext);

  return (
    <div className="settings-page">
      <h2>Pick Your Theme</h2>

      <SketchPicker
        color={"#4caf50"}
        onChangeComplete={(color) => {
          changeThemeColor(color.hex);
        }}
      />
    </div>
  );
}
