import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ScrollableDropdown from "./ScrollableDropdown";

describe("ScrollableDropdown - Low Level Tests", () => {
    const options = ["Option 1", "Option 2", "Option 3"];

    const renderDropdown = (selectedIndex = 0, onChange = () => { }) => {
        render(
            <ScrollableDropdown
                options={options}
                selectedIndex={selectedIndex}
                onChange={onChange}
                width={150}
                optionHeight={40}
                maxHeight={200}
            />
        );
    };

    test("renders selected option correctly", () => {
        renderDropdown();
        const selectedBox = screen.getByText("Option 1");
        expect(selectedBox).toBeInTheDocument();
    });

    test("dropdown is hidden initially", () => {
        renderDropdown();
        const dropdown = screen.queryByText("Option 2");
        expect(dropdown).not.toBeInTheDocument();
    });

    test("opens dropdown on click and shows all options", async () => {
        renderDropdown();
        const selectedBox = screen.getByText("Option 1");
        await userEvent.click(selectedBox);

        options.forEach((_, i) => {
            const option = screen.getByTestId(`dropdown-option-${i}`);
            expect(option).toBeInTheDocument();
            expect(option).toHaveTextContent(options[i]);
        });
    });

    test("calls onChange when an option is clicked", async () => {
        const handleChange = jest.fn();
        renderDropdown(0, handleChange);

        const selectedBox = screen.getByText("Option 1");
        await userEvent.click(selectedBox); // open dropdown

        const option2 = screen.getByText("Option 2");
        await userEvent.click(option2);

        expect(handleChange).toHaveBeenCalledWith(1);
        expect(handleChange).toHaveBeenCalledTimes(1);
    });

    test("closes dropdown after selecting an option", async () => {
        const handleChange = jest.fn();
        renderDropdown(0, handleChange);

        const selectedBox = screen.getByText("Option 1");
        await userEvent.click(selectedBox); // open dropdown

        const option3 = screen.getByText("Option 3");
        await userEvent.click(option3);

        expect(screen.queryByText("Option 2")).not.toBeInTheDocument();
    });
});
