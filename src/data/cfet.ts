import type { TheoryCourse } from './types'
import { CFET_UNITS_1_TO_3 } from './cfet_part1'
import { CFET_UNITS_4_TO_5 } from './cfet_part2'

export const CFET_COURSE: TheoryCourse = {
  kind: 'theory',
  code: '100108',
  shortName: 'CFET',
  title: 'Computer Fundamentals & Emerging Technologies',
  ltpc: '3-0-0-3',
  credits: 3,
  totalHours: 42,
  accent: '#B8F229',
  accentSoft: '#EFFCC9',
  doodle: 'cfet',
  tagline: 'CPUs, 2’s complement, OS, TCP/IP, IoT, blockchain & the biggest TSO boss fight.',
  intro:
    'The thickest TSO list in Sem-1 (**46 solved TSOs!**), yet also the most intuitive—especially if you’re a CS/IT/ECE-adjacent student. Every single table (SRAM vs DRAM, Compiler vs Interpreter, 1’s vs 2’s comp, CLI vs GUI, TCP vs UDP, LAN vs WAN) is ready to lift straight into your answer sheet.',
  syllabusQuirk:
    'Standalone course 100105 (Introduction to AI) is excluded as requested. Only CFET’s own brief syllabus entry (Topic 5.3 / TSO 5e) is kept concise here so your CFET exam prep stays 100% complete!',
  cos: [
    { id: 'CO1', statement: 'Analyze the structure and interaction of computer system components.' },
    { id: 'CO2', statement: 'Apply number system conversions and data representation techniques to solve computational problems.' },
    { id: 'CO3', statement: 'Differentiate types of operating systems based on their functions and suitability for various applications.' },
    { id: 'CO4', statement: 'Analyse computer network components, topologies, and data communication processes.' },
    { id: 'CO5', statement: 'Identify appropriate emerging technologies to address the given engineering problems.' },
  ],
  references: [
    { title: 'Computer Fundamentals', authors: 'P. K. Sinha & Priti Sinha', publisher: 'BPB Publications, 6th Ed. ISBN: 978-8176567527' },
    { title: 'Introduction to Computers', authors: 'Peter Norton', publisher: 'McGraw Hill, 7th Ed. ISBN: 978-0070636774' },
    { title: 'Data Representation and Computer Logic', authors: 'Charles M. Gilmore', publisher: 'McGraw Hill. ISBN: 978-0070245754' },
    { title: 'Operating System Concepts', authors: 'Abraham Silberschatz, Peter B. Galvin & Greg Gagne', publisher: 'Wiley, 10th Ed. ISBN: 978-1119456339' },
    { title: 'Data Communications and Networking', authors: 'Behrouz A. Forouzan', publisher: 'McGraw Hill, 5th Ed. ISBN: 978-0073376226' },
    { title: 'IoT for Beginners: Architecture, Principles and Applications', authors: 'Amita Kapoor & Vinay Chopra', publisher: 'BPB Publications, 1st Ed. ISBN: 978-9355510063' },
    { title: 'Fundamentals of Cyber Security', authors: 'Mayank Bhushan, Rajkumar Singh Rathore & Aatif Jamshed', publisher: 'BPB Publications, 1st Ed. ISBN: 9789386551559' },
    { title: 'Artificial Intelligence: A Guide for Thinking Humans', authors: 'Melanie Mitchell', publisher: 'Farrar, Straus and Giroux, 1st Ed. ISBN: 9780374257835' },
  ],
  units: [...CFET_UNITS_1_TO_3, ...CFET_UNITS_4_TO_5],
}
