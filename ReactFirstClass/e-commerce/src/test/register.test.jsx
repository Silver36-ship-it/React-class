import {test, expect} from "vitest"
import Register from "../assets/auth/register/Register";
import {render,screen,fireEvent} from "@testing-library/react"

test("that the firstName input works",()=>{
    render(<Register/>)
    const input = screen.getByLabelText(/firstName/i)
    fireEvent.change(input, {target:{value:"Nene"}});
    expect(input.value).toBe("Nene");

})