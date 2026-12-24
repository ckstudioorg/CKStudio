import React from 'react';

/** Names of companies or projects in a running line, separated by small gold diamonds */
const NameList: React.FC<{ names: string[]; className?: string }> = ({ names, className = '' }) => (
    <ul data-rise className={`flex flex-wrap content-start items-center gap-x-4 gap-y-2 font-display text-[1.35rem] leading-[1.4] text-ivory/90 md:text-[1.7rem] ${className}`}>
        {names.map((name, i) => (
            <li key={name} className="flex items-center gap-4">
                {name}
                {i < names.length - 1 && <span aria-hidden="true" className="h-[5px] w-[5px] shrink-0 rotate-45 bg-gold/70" />}
            </li>
        ))}
    </ul>
);

export default NameList;
