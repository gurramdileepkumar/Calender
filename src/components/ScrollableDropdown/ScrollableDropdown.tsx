import React, { useState, useRef, useEffect } from "react";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import styles from "./ScrollableDropdown.module.css";

interface ScrollableDropdownProps {
    options: string[];
    selectedIndex: number;
    onChange: (index: number) => void;
    width?: number;
    optionHeight?: number;
    maxHeight?: number; 
}

const ScrollableDropdown: React.FC<ScrollableDropdownProps> = ({
    options,
    selectedIndex,
    onChange,
    width = 150,
    optionHeight = 40,
    maxHeight = 200,
}) => {
    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div
            ref={containerRef}
            className={styles.container}
            style={{ width }}
        >
            {/* Selected Box */}
            <div
                className={styles.selectedBox}
                onClick={() => setOpen(!open)}
                style={{ height: optionHeight }}
            >
                <span>{options[selectedIndex]}</span>
                <span className={styles.dropdownIcon}>
                    {open ? <ArrowDropUpIcon /> : <ArrowDropDownIcon />}
                </span>
            </div>

            {/* Dropdown */}
            {open && (
                <div
                    className={styles.dropdown}
                    style={{ maxHeight }}
                >
                    {options.map((option, i) => (
                        <div
                            key={i}
                            onClick={() => {
                                onChange(i);
                                setOpen(false);
                            }}
                            className={`${styles.option} ${
                                selectedIndex === i ? styles.optionSelected : ""
                            }`}
                            style={{ height: optionHeight, lineHeight: `${optionHeight}px` }}
                            data-testid={`dropdown-option-${i}`}
                        >
                            {option}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ScrollableDropdown;
