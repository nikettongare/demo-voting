'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

// Types
interface VoteState {
  positionA: boolean;
  positionB1: boolean;
  positionB2: boolean;
  positionC: boolean;
}

type VotePosition = keyof VoteState;

// Constants
const MARATHI_NUMBERS = ['१', '२', '३', '४', '५'];

// EVM 1 - Two sections with different wards
const EVM1_CONFIG = {
  sections: [
    {
      title: 'प्रभाग क्र. 20 (अ)',
      bgColor: '#ffffff',
      rows: 5,
      candidate: {
        position: 4,
        name: 'शेंडगे जालिंदर महादेव',
        label: 'जागा - अ',
        voteKey: 'positionA' as VotePosition,
      },
    },
    {
      title: 'प्रभाग क्र. 20 (ब)',
      bgColor: '#FFD0DA',
      rows: 5,
      candidate: {
        position: 2,
        name: 'सौ. अर्चना शैलेंद्र निळकंठ',
        label: 'जागा - ब',
        voteKey: 'positionB1' as VotePosition,
      },
    },
  ],
};

// EVM 2 - Yellow background - 1 candidate at position 5
const EVM2_CONFIG = {
  bgColor: '#FDF6A4',
  title: 'प्रभाग क्र. 20 (क)',
  candidates: [
    {
      position: 5,
      name: 'सौ. अनिता किशोर मानकापे',
      label: 'प्रभाग क्र. 20 (क)',
      voteKey: 'positionB2' as VotePosition,
      bgColor: '#FDF6A4',
    },
  ],
};

// EVM 3 - Light Blue background - 1 candidate at position 2
const EVM3_CONFIG = {
  bgColor: '#94d5ff',
  title: 'प्रभाग क्र. 20 (ड)',
  candidates: [
    {
      position: 2,
      name: 'योगेश रतन वाणी',
      label: 'प्रभाग क्र. 20 (ड)',
      voteKey: 'positionC' as VotePosition,
      bgColor: '#94d5ff',
    },
  ],
};

// Components
interface CandidateConfig {
  position: number;
  name: string;
  label: string;
  voteKey: VotePosition;
  bgColor?: string;
}

interface SectionConfig {
  title: string;
  bgColor: string;
  rows: number;
  candidate: {
    position: number;
    name: string;
    label: string;
    voteKey: VotePosition;
  };
}

interface EVMTableProps {
  bgColor: string;
  title?: string;
  candidates: CandidateConfig[];
  votes: VoteState;
  onVote: (position: VotePosition) => void;
  onWrongClick: () => void;
  animationOffset: number;
}

interface EVMTableWithSectionsProps {
  sections: SectionConfig[];
  votes: VoteState;
  onVote: (position: VotePosition) => void;
  onWrongClick: () => void;
  secondSectionRef?: React.RefObject<HTMLTableRowElement | null>;
}

function EVMTable({
  bgColor,
  title,
  candidates,
  votes,
  onVote,
  onWrongClick,
  animationOffset,
}: EVMTableProps) {
  const allCandidatesVoted = candidates.every((c) => votes[c.voteKey]);

  return (
    <div className="evm-machine mt-6">
      {/* EVM Header Bar */}
      <div className="flex h-8 rounded-t-lg overflow-hidden border-b-2 border-gray-400">
        <div className="w-12 bg-[#1a4b8c]"></div>
        <div className="flex-1 bg-linear-to-b from-gray-300 to-gray-400"></div>
        <div className="w-12 bg-[#1a4b8c]"></div>
      </div>

      {/* EVM Body */}
      <div className="bg-linear-to-b from-gray-200 to-gray-300 p-1">
        <table className="w-full border-collapse">
          {/* Table Header */}
          <thead>
            <tr className="bg-gray-300">
              <td className="border border-gray-400">
                <div className="flex items-center px-2 py-1">
                  <div className="w-8 text-center text-xs font-bold text-gray-700">
                    अ. क्र.
                  </div>
                  <div className="flex-1 pl-2 text-xs font-bold text-gray-700">
                    उमेदवार नाव
                  </div>
                  <div className="w-12 text-center text-xs font-bold text-gray-700">
                    चिन्ह
                  </div>
                </div>
              </td>
              <td className="w-24 bg-linear-to-b from-gray-300 to-gray-400 border border-gray-500 text-center text-xs font-bold text-gray-700 py-1">
                बटन
              </td>
            </tr>
          </thead>
          <tbody>
            {/* Title Row */}
            {title && (
              <tr className="evm-row" style={{ animationDelay: `${animationOffset * 0.1}s` }}>
                <td
                  colSpan={2}
                  className="bg-[#1a4b8c] text-white text-center font-bold py-2 text-sm border border-gray-500"
                >
                  {title}
                </td>
              </tr>
            )}
            {[1, 2, 3, 4, 5].map((num, idx) => {
              const candidate = candidates.find((c) => c.position === num);
              const isTarget = candidate !== undefined;
              const isVoted = candidate ? votes[candidate.voteKey] : false;
              const shouldHide = allCandidatesVoted && !isTarget;

              return (
                <tr
                  key={num}
                  className="evm-row"
                  style={{
                    animationDelay: `${(idx + animationOffset + (title ? 1 : 0)) * 0.1}s`,
                    display: shouldHide ? 'none' : undefined,
                  }}
                >
                  {/* Main content area */}
                  <td
                    className={`border border-gray-400 align-middle ${isTarget ? 'py-6' : 'py-3'}`}
                    style={{
                      backgroundColor: candidate?.bgColor || bgColor,
                    }}
                  >
                    <div className="flex items-center h-full px-2">
                      {/* Serial Number */}
                      <div
                        className={`w-8 text-center text-lg font-bold ${
                          isTarget ? 'text-red-600' : 'text-gray-700'
                        }`}
                      >
                        {MARATHI_NUMBERS[num - 1]}.
                      </div>
                      {/* Candidate Info - Name only, no label */}
                      <div className="flex-1 pl-2 text-sm font-bold">
                        {candidate && (
                          <span className="text-gray-800">{candidate.name}</span>
                        )}
                      </div>
                      {/* Party Symbol */}
                      {isTarget && (
                        <div
                          className="w-12 h-12 bg-center bg-no-repeat bg-contain mr-2"
                          style={{ backgroundImage: "url('/NISHANI_KAMAL.png')" }}
                        />
                      )}
                    </div>
                  </td>

                  {/* Button Panel */}
                  <td className="w-24 bg-linear-to-b from-gray-300 to-gray-400 border border-gray-500 align-middle">
                    <div className="flex items-center justify-center gap-2 px-2 py-1">
                      {/* Indicator Light */}
                      <div
                        className={`w-3 h-3 rounded-full border border-gray-600 ${
                          isVoted
                            ? 'bg-green-500 shadow-[0_0_8px_#22c55e]'
                            : 'bg-red-600'
                        }`}
                      />
                      {/* Vote Button */}
                      {isTarget && candidate ? (
                        <button
                          className="evm-button"
                          onClick={() => !isVoted && onVote(candidate.voteKey)}
                        >
                          बटण दाबा
                        </button>
                      ) : (
                        <button className="evm-button" onClick={onWrongClick} />
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* EVM Footer */}
      <div className="h-4 bg-linear-to-b from-gray-400 to-gray-500 rounded-b-lg"></div>
    </div>
  );
}

// EVM Table with Sections (for EVM1 with multiple wards)
function EVMTableWithSections({
  sections,
  votes,
  onVote,
  onWrongClick,
  secondSectionRef,
}: EVMTableWithSectionsProps) {
  const allCandidatesVoted = sections.every((s) => votes[s.candidate.voteKey]);

  let animationIdx = 0;

  return (
    <div className="evm-machine mt-6">
      {/* EVM Header Bar */}
      <div className="flex h-8 rounded-t-lg overflow-hidden border-b-2 border-gray-400">
        <div className="w-12 bg-[#1a4b8c]"></div>
        <div className="flex-1 bg-linear-to-b from-gray-300 to-gray-400"></div>
        <div className="w-12 bg-[#1a4b8c]"></div>
      </div>

      {/* EVM Body */}
      <div className="bg-linear-to-b from-gray-200 to-gray-300 p-1">
        <table className="w-full border-collapse">
          {/* Table Header */}
          <thead>
            <tr className="bg-gray-300">
              <td className="border border-gray-400">
                <div className="flex items-center px-2 py-1">
                  <div className="w-8 text-center text-xs font-bold text-gray-700">
                    अ. क्र.
                  </div>
                  <div className="flex-1 pl-2 text-xs font-bold text-gray-700">
                    उमेदवार नाव
                  </div>
                  <div className="w-12 text-center text-xs font-bold text-gray-700">
                    चिन्ह
                  </div>
                </div>
              </td>
              <td className="w-24 bg-linear-to-b from-gray-300 to-gray-400 border border-gray-500 text-center text-xs font-bold text-gray-700 py-1">
                बटन
              </td>
            </tr>
          </thead>
          <tbody>
            {sections.map((section, sectionIdx) => {
              const { title, bgColor, rows, candidate } = section;
              const isVoted = votes[candidate.voteKey];
              const sectionRows = [];

              // Section Title Row
              sectionRows.push(
                <tr
                  key={`section-title-${sectionIdx}`}
                  className="evm-row"
                  style={{ animationDelay: `${animationIdx++ * 0.05}s` }}
                >
                  <td
                    colSpan={2}
                    className="bg-[#1a4b8c] text-white text-center font-bold py-2 text-sm border border-gray-500"
                  >
                    {title}
                  </td>
                </tr>
              );

              // Data Rows
              for (let i = 1; i <= rows; i++) {
                const isTarget = i === candidate.position;
                const shouldHide = allCandidatesVoted && !isTarget;
                // Add ref to the candidate row in the second section (for scroll)
                const rowRef = sectionIdx === 1 && isTarget ? secondSectionRef : undefined;

                sectionRows.push(
                  <tr
                    key={`section-${sectionIdx}-row-${i}`}
                    ref={rowRef}
                    className="evm-row"
                    style={{
                      animationDelay: `${animationIdx++ * 0.05}s`,
                      display: shouldHide ? 'none' : undefined,
                    }}
                  >
                    {/* Main content area */}
                    <td
                      className={`border border-gray-400 align-middle ${isTarget ? 'py-6' : 'py-3'}`}
                      style={{ backgroundColor: bgColor }}
                    >
                      <div className="flex items-center h-full px-2">
                        {/* Serial Number */}
                        <div
                          className={`w-8 text-center text-lg font-bold ${
                            isTarget ? 'text-red-600' : 'text-gray-700'
                          }`}
                        >
                          {MARATHI_NUMBERS[i - 1]}.
                        </div>
                        {/* Candidate Info - Name only, no label */}
                        <div className="flex-1 pl-2 text-sm font-bold">
                          {isTarget && (
                            <span className="text-gray-800">{candidate.name}</span>
                          )}
                        </div>
                        {/* Party Symbol */}
                        {isTarget && (
                          <div
                            className="w-12 h-12 bg-center bg-no-repeat bg-contain mr-2"
                            style={{ backgroundImage: "url('/NISHANI_KAMAL.png')" }}
                          />
                        )}
                      </div>
                    </td>

                    {/* Button Panel */}
                    <td className="w-24 bg-linear-to-b from-gray-300 to-gray-400 border border-gray-500 align-middle">
                      <div className="flex items-center justify-center gap-2 px-2 py-1">
                        {/* Indicator Light */}
                        <div
                          className={`w-3 h-3 rounded-full border border-gray-600 ${
                            isTarget && isVoted
                              ? 'bg-green-500 shadow-[0_0_8px_#22c55e]'
                              : 'bg-red-600'
                          }`}
                        />
                        {/* Vote Button */}
                        {isTarget ? (
                          <button
                            className="evm-button"
                            onClick={() => !isVoted && onVote(candidate.voteKey)}
                          >
                            बटण दाबा
                          </button>
                        ) : (
                          <button className="evm-button" onClick={onWrongClick} />
                        )}
                      </div>
                    </td>
                  </tr>
                );
              }

              return sectionRows;
            })}
          </tbody>
        </table>
      </div>

      {/* EVM Footer */}
      <div className="h-4 bg-linear-to-b from-gray-400 to-gray-500 rounded-b-lg"></div>
    </div>
  );
}

interface ThankYouModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function ThankYouModal({ isOpen, onClose }: ThankYouModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-1000 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-[380px] w-[92%] overflow-hidden shadow-2xl animate-scaleIn">
        {/* Tricolor Header */}
        <div className="h-2 flex">
          <div className="flex-1 bg-[#FF9933]"></div>
          <div className="flex-1 bg-white"></div>
          <div className="flex-1 bg-[#138808]"></div>
        </div>

        {/* Close Button */}
        <div className="flex justify-end px-3 pt-2">
          <button
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 border-none text-gray-500 text-xl cursor-pointer flex items-center justify-center transition-colors"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="px-6 pb-6 text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-linear-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg">
            <svg
              className="w-10 h-10 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          {/* Title */}
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            🎉 धन्यवाद! 🎉
          </h2>

          {/* Thank You Image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/dhanyawad.png"
            alt="Thank You"
            className="max-w-[200px] mx-auto mb-4 rounded-lg"
          />

          {/* Message */}
          <p className="text-gray-600 text-base mb-2">
            डेमो मतदान पूर्ण झाले आहे!
          </p>
          <p className="text-sm text-gray-500 mb-4">
            मतदानाच्या दिवशी कमळ चिन्हावर बटन दाबा
          </p>

          {/* Lotus Symbol */}
          <div className="flex justify-center mb-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/NISHANI_KAMAL.png"
              alt="Lotus"
              className="w-16 h-16"
            />
          </div>

          {/* Button */}
          <button
            className="w-full py-3 px-6 bg-linear-to-r from-[#FF9933] via-white to-[#138808] text-gray-800 font-bold rounded-xl cursor-pointer shadow-md hover:shadow-lg transition-all border-2 border-gray-200"
            onClick={onClose}
          >
            पुन्हा मतदान करा
          </button>
        </div>

        {/* Bottom Tricolor */}
        <div className="h-2 flex">
          <div className="flex-1 bg-[#FF9933]"></div>
          <div className="flex-1 bg-white"></div>
          <div className="flex-1 bg-[#138808]"></div>
        </div>
      </div>
    </div>
  );
}

// Main Component
export default function Home() {
  const [votes, setVotes] = useState<VoteState>({
    positionA: false,
    positionB1: false,
    positionB2: false,
    positionC: false,
  });
  const [showModal, setShowModal] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const correctAudioRef = useRef<HTMLAudioElement | null>(null);
  const errorAudioRef = useRef<HTMLAudioElement | null>(null);
  const sectionB1Ref = useRef<HTMLTableRowElement | null>(null);
  const evm2Ref = useRef<HTMLDivElement | null>(null);
  const evm3Ref = useRef<HTMLDivElement | null>(null);

  const allVoted =
    votes.positionA && votes.positionB1 && votes.positionB2 && votes.positionC;

  const handleVote = (position: VotePosition) => {
    if (votes[position]) return;

    setVotes((prev) => ({ ...prev, [position]: true }));

    setTimeout(() => {
      if (position === 'positionA' && sectionB1Ref.current) {
        // After voting for positionA, scroll to positionB1 (second section in EVM1)
        sectionB1Ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (position === 'positionB1' && evm2Ref.current) {
        // After voting for positionB1, scroll to EVM2
        evm2Ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (position === 'positionB2' && evm3Ref.current) {
        // After voting for positionB2, scroll to EVM3
        evm3Ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 300);
  };

  const handleWrongClick = () => {
    if (errorAudioRef.current) {
      errorAudioRef.current.currentTime = 0;
      errorAudioRef.current.play().catch(() => {});
    }
  };

  const handleWhatsAppShare = () => {
    const currentUrl = window.location.href;
    const message = encodeURIComponent(
      `${currentUrl}\nमी डेमो मतदान केले, तुम्ही केले का?`
    );
    window.open(`https://api.whatsapp.com/send?text=${message}`, '_blank');
  };

  const closeModal = () => {
    setShowModal(false);
    setVotes({
      positionA: false,
      positionB1: false,
      positionB2: false,
      positionC: false,
    });
    if (correctAudioRef.current) {
      correctAudioRef.current.pause();
      correctAudioRef.current.currentTime = 0;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  useEffect(() => {
    if (allVoted && !showModal) {
      const correctAudio = correctAudioRef.current;
      const lastAudio = audioRef.current;

      const handleCorrectEnd = () => {
        // When correct.mp3 ends, show popup AND play last.mp3 together
        setShowModal(true);
        if (lastAudio) {
          lastAudio.play().catch(() => {});
        }
      };

      const timer = setTimeout(() => {
        if (correctAudio) {
          // Set up event listener
          correctAudio.addEventListener('ended', handleCorrectEnd);
          // Play correct.mp3 first
          correctAudio.play().catch(() => {});
        } else {
          setShowModal(true);
        }
      }, 100);

      return () => {
        clearTimeout(timer);
        // Cleanup event listener
        if (correctAudio) {
          correctAudio.removeEventListener('ended', handleCorrectEnd);
        }
      };
    }
  }, [allVoted, showModal]);

  return (
    <>
      <audio ref={audioRef} src="/last.mp3" preload="auto" />
      <audio ref={correctAudioRef} src="/correct.mp3" preload="auto" />
      <audio ref={errorAudioRef} src="/error.mp3" preload="auto" />

      <div className="min-h-screen pb-20">
        {/* Sticky Header */}
        <header className="sticky top-0 z-100 bg-[#f75b18]">
          <h5 className="text-white text-center text-md font-bold drop-shadow-sm py-2">
            छत्रपती संभाजी नगर महानगरपालिका निवडणूक २०२६
          </h5>
        </header>

        <div className="w-full max-w-[600px] mx-auto px-2.5">
          <main className="pb-3">
            <br />

            {/* Info Row */}
            <div className="flex items-center justify-between">
              <h5 className="text-[#212529] font-bold text-sm">
                प्रभाग क्रमांक 20
              </h5>
              <h3 className="text-[#f94d04] text-lg">
                <b>डेमो मतदान यंत्र</b>
              </h3>
              <Image
                src="/wp.png"
                alt="Share on WhatsApp"
                width={100}
                height={35}
                className="cursor-pointer transition-transform duration-200 h-[35px] w-auto rounded-md hover:scale-105"
                onClick={handleWhatsAppShare}
              />
            </div>

            {/* Instruction Bar */}
            <div className="bg-[#003399] rounded-full text-white py-3 px-3.5 text-center my-1.5">
              डेमो मतदानासाठी कमळ निशाणी समोरील निळे बटण दाबावे
            </div>

            {/* Candidates Alert Box */}
            <div className="mt-2 bg-amber-200 py-2 px-3 rounded-lg text-sm">
              मतदानाच्या दिवशी सुद्धा{' '}
              <strong>&quot;भारतीय जनता पार्टी&quot;</strong> पक्षाचे लोकप्रिय
              उमेदवार
              <ul className="mb-2 mt-1.5 space-y-1">
                <li>
                  <b>प्रभाग क्र. 20 (अ) - शेंडगे जालिंदर महादेव</b>
                </li>
                <li>
                  <b>प्रभाग क्र. 20 (ब) - सौ. अर्चना शैलेंद्र निळकंठ</b>
                </li>
                <li>
                  <b>प्रभाग क्र. 20 (क) - सौ. अनिता किशोर मानकापे</b>
                </li>
                <li>
                  <b>प्रभाग क्र. 20 (ड) - योगेश रतन वाणी</b>
                </li>
              </ul>
              <div className="text-center">
                यांना त्यांच्या नाव व <b>कमळ</b> निशाणी समोरील बटन दाबून प्रचंड
                मताने विजयी करा!
              </div>
            </div>

            {/* Date Alert Box */}
            <div className="mt-2 bg-amber-200 py-2 px-3 rounded-lg text-sm">
              मतदान दि.- <b>१५/०१/२०२६ रोजी स. ०७:३० ते सायं. ०५:३० पर्यंत</b>
            </div>

            {/* EVM Machine 1 - With Sections */}
            <EVMTableWithSections
              sections={EVM1_CONFIG.sections}
              votes={votes}
              onVote={handleVote}
              onWrongClick={handleWrongClick}
              secondSectionRef={sectionB1Ref}
            />

            {/* EVM Machine 2 */}
            <div ref={evm2Ref}>
              <EVMTable
                bgColor={EVM2_CONFIG.bgColor}
                title={EVM2_CONFIG.title}
                candidates={EVM2_CONFIG.candidates}
                votes={votes}
                onVote={handleVote}
                onWrongClick={handleWrongClick}
                animationOffset={5}
              />
            </div>

            {/* EVM Machine 3 */}
            <div ref={evm3Ref}>
              <EVMTable
                bgColor={EVM3_CONFIG.bgColor}
                title={EVM3_CONFIG.title}
                candidates={EVM3_CONFIG.candidates}
                votes={votes}
                onVote={handleVote}
                onWrongClick={handleWrongClick}
                animationOffset={10}
              />
            </div>
          </main>
        </div>
      </div>

      <ThankYouModal isOpen={showModal} onClose={closeModal} />
    </>
  );
}
