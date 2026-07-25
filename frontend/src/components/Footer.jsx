import { Eye, Code, Cpu, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-primary to-secondary text-white">
                <Eye size={16} />
              </div>
              <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                PetVision
              </span>
            </div>
            <p className="text-sm text-slate-500 max-w-xs">
              A high-precision image classification tool powered by Support Vector Machines (SVM) to detect cats and dogs.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase">Platform</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/" className="text-sm text-slate-500 hover:text-primary">Home</Link>
              </li>
              <li>
                <Link to="/prediction" className="text-sm text-slate-500 hover:text-primary">Classification</Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-slate-500 hover:text-primary">Technical Specs</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase">Technology</h3>
            <div className="mt-4 space-y-3">
              <div className="flex items-center space-x-2 text-sm text-slate-500">
                <Cpu size={16} className="text-slate-400" />
                <span>SVM Kernel classifier</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-500">
                <ShieldCheck size={16} className="text-slate-400" />
                <span>Scikit-Learn & OpenCV</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-slate-400">
            &copy; 2026 PetVision. All rights reserved. SkillCraft Technology ML Internship Task 3.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="https://github.com/Pannaga-Hegde" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary">
              <Code size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
