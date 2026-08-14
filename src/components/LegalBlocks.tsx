import React from 'react';
import {
  LegalBlock,
  SUPPORT_EMAIL,
  SUPPORT_MAILTO,
  SUPPORT_PHONE,
  SUPPORT_PHONE_TEL,
} from '../data/legalContent';

function isEmailText(text: string): boolean {
  return text.includes(SUPPORT_EMAIL);
}

export const LegalBlocks: React.FC<{ blocks: LegalBlock[] }> = ({ blocks }) => (
  <div className="space-y-2.5">
    {blocks.map((block, i) =>
      'p' in block ? (
        <p key={i} className="text-[12px] leading-relaxed text-[#CFCFCF]">
          {isEmailText(block.p) ? (
            <>
              {block.p.split(SUPPORT_EMAIL).map((part, idx, arr) => (
                <React.Fragment key={idx}>
                  {part}
                  {idx < arr.length - 1 && (
                    <a href={SUPPORT_MAILTO} className="text-[#F08C32] font-semibold break-all">
                      {SUPPORT_EMAIL}
                    </a>
                  )}
                </React.Fragment>
              ))}
            </>
          ) : (
            block.p
          )}
        </p>
      ) : (
        <ul key={i} className="list-disc pl-4 space-y-1">
          {block.ul.map((item) => (
            <li key={item} className="text-[12px] leading-relaxed text-[#CFCFCF]">
              {item.startsWith('Email: ') ? (
                <>
                  Email:{' '}
                  <a href={SUPPORT_MAILTO} className="text-[#F08C32] font-semibold break-all">
                    {SUPPORT_EMAIL}
                  </a>
                </>
              ) : item.startsWith('Phone: ') ? (
                <>
                  Phone:{' '}
                  <a href={`tel:${SUPPORT_PHONE_TEL}`} className="text-[#F08C32] font-semibold">
                    {SUPPORT_PHONE}
                  </a>
                </>
              ) : (
                item
              )}
            </li>
          ))}
        </ul>
      ),
    )}
  </div>
);
