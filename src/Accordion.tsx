import { createContext, useContext, useEffect, useState, useMemo } from "react"
import { ChevronDown } from "react-feather";
import { motion, AnimatePresence } from "framer-motion"; 

type AccordionContextType = {
  selected: string | null;
  setSelected: (value: string | null) => void;
};

type AccordionProps = {
  children: React.ReactNode;
  value?: string;
  onChange?: (value: string | null) => void;
  [key: string]: unknown;
};

type AccordionItemProps = {
  children: React.ReactNode;
  value: string;
  trigger: React.ReactNode;
  [key: string]: unknown;
};

const AccordionContext = createContext<AccordionContextType | undefined>(undefined);

export default function Accordion({ children, value, onChange, ...props }: Readonly<AccordionProps>) {
  const [selected, setSelected] = useState<string | null>(value ?? null);

  useEffect(() => {
    onChange?.(selected);
  }, [selected, onChange]);

  const contextValue = useMemo(() => ({ selected, setSelected }), [selected, setSelected]);

  return (
    <ul {...props}>
      <AccordionContext.Provider value={contextValue}>
        {children}
      </AccordionContext.Provider>
    </ul>
  );
}

const transition = { type: 'spring' as const, stiffness: 150, damping: 22 };

export function AccordionItem({ children, value, trigger, ...props }: Readonly<AccordionItemProps>) {
  const context = useContext(AccordionContext);
  
  if (context === undefined) {
    throw new Error("AccordionItem must be used within an Accordion");
  }


  
  const { selected, setSelected } = context;
  const open = selected === value;

  // const ref = useRef<HTMLDivElement>(null); 

  return (
    <li className="border-b bg-card border-border transition-all" {...props}>
      <header
        role="button"
        onClick={() => setSelected(open ? null : value)}
        className="flex justify-between items-center p-4 font-medium text-card-foreground"
      >
        {trigger}
        <ChevronDown
          size={16}
          className={`transition-transform duration-200  ${open ? "rotate-180" : ""}`}
        />
      </header>
    
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial="collapsed"
            animate="open"
            exit="collapsed"
            variants={{
              open: { height: "auto" },
              collapsed: { height: 0 },
            }}
            transition={transition} 
            className="overflow-hidden"
          >
            <div className="pt-2 p-4 text-card-foreground">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}