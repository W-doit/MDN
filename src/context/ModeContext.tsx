import React, { createContext, useState, ReactNode } from 'react';

// Define the type for the mode
export type Mode = 'entrada' | 'visualizacion';

// Create the context
export const ModeContext = createContext<{
  mode: Mode;
  setMode: React.Dispatch<React.SetStateAction<Mode>>;
}>({
  mode: 'entrada',
  setMode: () => {},
});

// Create a provider component
export const ModeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<Mode>('entrada');

  return (
    <ModeContext.Provider value={{ mode, setMode }}>
      {children}
    </ModeContext.Provider>
  );
};