import type { LabCourse } from '../types'
import { PPS_C_EXPERIMENTS } from './ppsLab_c'
import { PPS_CPP_EXPERIMENTS } from './ppsLab_cpp'

export const PPS_LAB: LabCourse = {
  kind: 'lab',
  code: '100112P',
  shortName: 'PPS Lab (C/C++)',
  title: 'Programming for Problem Solving Lab',
  ltpc: '0-0-2-1',
  credits: 1,
  accent: '#4ADE80',
  accentSoft: '#DCFCE7',
  doodle: 'pps-lab',
  tagline: 'Semicolons, segfaults, pointers, OOP, templates & 17 clean gcc/g++-ready programs.',
  intro:
    'All 17 official experiments: LE-1 to LE-10 in C (I/O, loops, arrays, matrices, pointers, recursion, structs/unions, files) and LE-11 to LE-17 in C++ OOP (classes, deep-copy constructors, static/friend, 5 inheritances, polymorphism, exceptions, templates). Every single program is complete, copy-paste-ready, and compiler-verified!',
  syllabusQuirk:
    'Two tiny syllabus typos handled cleanly: (1) LE-6 says “without using pointer arithmetic” while LSO 6.1–6.2 & sub-task (ii) mandate pointers (we implement pointers & note the index fallback); (2) page 30 repeats label `LSO 10.3` twice (we cover BOTH display and keyword search in LE-10!).',
  cos: [
    { id: 'CO1', statement: 'Develop basic C programs to solve given problems by developing algorithms.' },
    { id: 'CO2', statement: 'Implement structured programming constructs to solve computational problems in C.' },
    { id: 'CO3', statement: 'Apply advanced memory and data management techniques to design efficient C programs.' },
    { id: 'CO4', statement: 'Design object-oriented C++ programs using foundational OOP principles.' },
    { id: 'CO5', statement: 'Apply advanced OOP concepts to build robust software solutions.' },
  ],
  experiments: [...PPS_C_EXPERIMENTS, ...PPS_CPP_EXPERIMENTS],
}
