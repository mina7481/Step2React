import { useEffect } from "react";

export const useConsoleLog = <T>(input: T): void => {
  useEffect(() => {
    console.log(input);
  }, [input]);
};