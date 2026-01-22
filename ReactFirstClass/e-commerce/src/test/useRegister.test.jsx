import {describe, it, expect} from "vitest";
import {renderHook} from "@testing-library/react"
import useRegister from "../customHooks/useRegister";

describe("useRegister",()=>{
    it("should return firstName and a succesful message",()=>{
        const userDetails={
            firstName: "chinedu",
            lastName: "Ibrahim",
            email: "chinedu@gmail.com",
            password: "123456"
        }
        const {result} = renderHook(()=>useRegister(userDetails))
        expect(result.current.name).toBe("chinedu")
        expect(result.current.message).toMatch(/Successfully registered/i)

    })
})