window.OSData = {
  "mcqs": [
    {
      "id": "May23-Q1",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "regulation": "18CSC",
      "qNum": 1,
      "unit": 1,
      "question": "The main advantages of batch operating system is ________.",
      "options": [
        "Low cost",
        "Multiple users can share the batch system",
        "Easy debug",
        "Suitable for managing small work"
      ],
      "answerIndex": 1,
      "why": "Batch operating systems pool jobs from multiple users so the CPU executes them continuously without manual setup delays; debugging is hard and small interactive tasks suit time-sharing better."
    },
    {
      "id": "May23-Q2",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "regulation": "18CSC",
      "qNum": 2,
      "unit": 1,
      "question": "Operating system is not a",
      "options": [
        "System software",
        "First loaded program by boot program",
        "Hardware software interface",
        "Application software"
      ],
      "answerIndex": 3,
      "why": "An operating system is system software loaded by the bootstrap program to act as an interface between hardware and user applications, not an application software program."
    },
    {
      "id": "May23-Q3",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "regulation": "18CSC",
      "qNum": 3,
      "unit": 1,
      "question": "Hardware interrupt is made by",
      "options": [
        "IRQ line",
        "Interrupt handles",
        "Special instructions",
        "Interrupt condition"
      ],
      "answerIndex": 0,
      "why": "Hardware devices signal hardware interrupts to the CPU over physical Interrupt Request (IRQ) lines, whereas software interrupts (traps) are triggered by special instructions."
    },
    {
      "id": "May23-Q4",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "regulation": "18CSC",
      "qNum": 4,
      "unit": 1,
      "question": "Virtual machine is used for",
      "options": [
        "Utilization of memory",
        "Running different operating systems simultaneously",
        "Frequently used program",
        "Multithreading"
      ],
      "answerIndex": 1,
      "why": "A virtual machine abstracts underlying hardware into isolated execution environments so multiple different guest operating systems can run simultaneously on a single host."
    },
    {
      "id": "May23-Q5",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "regulation": "18CSC",
      "qNum": 5,
      "unit": 3,
      "question": "Purpose of process scheduling is to ________",
      "options": [
        "Maximize waiting time",
        "Maximize throughput",
        "Maximize response time",
        "Maximize turnaround time"
      ],
      "answerIndex": 1,
      "why": "CPU scheduling aims to maximize CPU utilization and throughput while minimizing waiting time, turnaround time, and response time."
    },
    {
      "id": "May23-Q6",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "regulation": "18CSC",
      "qNum": 6,
      "unit": 3,
      "question": "Round Robin scheduling falls under the category of ________.",
      "options": [
        "Non-preemptive scheduling",
        "Preemptive scheduling",
        "Multiple level queue scheduling",
        "Priority scheduling"
      ],
      "answerIndex": 1,
      "why": "Round Robin is inherently preemptive because a running process is preempted when its fixed time quantum expires and placed at the tail of the ready queue."
    },
    {
      "id": "May23-Q7",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "regulation": "18CSC",
      "qNum": 7,
      "unit": 1,
      "question": "In real time operating system, ________.",
      "options": [
        "Kernel is not required",
        "Process scheduling can be done only once",
        "All process must be serviced by its deadline period",
        "All process have the same priority"
      ],
      "answerIndex": 2,
      "why": "Real-time operating systems enforce strict timing constraints so tasks complete within their defined deadline periods."
    },
    {
      "id": "May23-Q8",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "regulation": "18CSC",
      "qNum": 8,
      "unit": 1,
      "question": "A shell script is a file that contains",
      "options": [
        "Set of statements",
        "Scheduling algorithm",
        "Interrupt routine",
        "Sequence of operating system commands and shell commands"
      ],
      "answerIndex": 3,
      "why": "A shell script is a plain-text file containing a sequence of operating system and shell commands executed sequentially by the command-line interpreter."
    },
    {
      "id": "May23-Q9",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "regulation": "18CSC",
      "qNum": 9,
      "unit": 2,
      "question": "The hardware implementation which provides mutual exclusion is",
      "options": [
        "Counting semaphore",
        "Binary semaphore",
        "Test and set lock",
        "Scheduling algorithm"
      ],
      "answerIndex": 2,
      "why": "Test-and-set lock (TSL) is an atomic hardware instruction that supports mutual exclusion; counting and binary semaphores are OS-level software synchronization constructs."
    },
    {
      "id": "May23-Q10",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "regulation": "18CSC",
      "qNum": 10,
      "unit": 2,
      "question": "The reader-writer problem and its solutions, have been generalized to provide reader writer locks on some systems. The process wishing to modify the shared data must request the lock in ________.",
      "options": [
        "Read mode",
        "Write mode",
        "Read and write mode",
        "Exclusive mode"
      ],
      "answerIndex": 1,
      "why": "Reader-writer locks permit multiple concurrent processes to acquire the lock in read mode, while any process modifying shared data must acquire the lock in write mode."
    },
    {
      "id": "May23-Q11",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "regulation": "18CSC",
      "qNum": 11,
      "unit": 3,
      "question": "The circular wait condition can be prevented by ________.",
      "options": [
        "Defining a linear ordering of resources type",
        "Using thread",
        "Using pipes",
        "Thread and pipes"
      ],
      "answerIndex": 0,
      "why": "Assigning a strict linear ordering $F(R_i)$ to all resource types and requiring processes to request resources in increasing order makes circular wait impossible."
    },
    {
      "id": "May23-Q12",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "regulation": "18CSC",
      "qNum": 12,
      "unit": 3,
      "question": "For non sharable resources like a printer, mutual exclusion ________.",
      "options": [
        "Must exist",
        "Must not exist",
        "May exist",
        "Partially exist"
      ],
      "answerIndex": 0,
      "why": "A non-sharable resource such as a printer cannot be simultaneously used by multiple processes, so mutual exclusion intrinsically must hold."
    },
    {
      "id": "May23-Q13",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "regulation": "18CSC",
      "qNum": 13,
      "unit": 4,
      "question": "The last on the hierarchy scale of memory device is ________.",
      "options": [
        "Main memory",
        "Secondary memory",
        "TLB",
        "Flash drives"
      ],
      "answerIndex": 1,
      "why": "From fastest/smallest to slowest/largest in the memory hierarchy (Registers -> TLB/Cache -> Main memory -> Flash drives -> Secondary magnetic storage), secondary memory sits last."
    },
    {
      "id": "May23-Q14",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "regulation": "18CSC",
      "qNum": 14,
      "unit": 4,
      "question": "In contiguous memory allocation ________.",
      "options": [
        "Each process is contained in a single contiguous section of memory",
        "All process are contained in a single contiguous section of memory",
        "The memory space is contiguous",
        "The memory space is not contiguous"
      ],
      "answerIndex": 0,
      "why": "In contiguous memory allocation, each individual process is loaded into a single contiguous region of physical memory addresses."
    },
    {
      "id": "May23-Q15",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "regulation": "18CSC",
      "qNum": 15,
      "unit": 4,
      "question": "Internal fragmentation occurs when a ________.",
      "options": [
        "Memory area remain unused because it is too large to be allocated",
        "Memory area remain unused because it is too small to be allocated",
        "More memory is allocated than requested by processor",
        "Less memory is allocated than requested by processor"
      ],
      "answerIndex": 2,
      "why": "Internal fragmentation happens when an allocated fixed partition or frame is larger than the requested memory size, leaving wasted space inside the allocated region."
    },
    {
      "id": "May23-Q16",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "regulation": "18CSC",
      "qNum": 16,
      "unit": 4,
      "question": "In virtual memory, swap space exist in ________.",
      "options": [
        "Cache",
        "Registers",
        "RAM",
        "Secondary storage"
      ],
      "answerIndex": 3,
      "why": "Swap space (backing store) resides on secondary storage (HDD/SSD) to hold pages swapped out of main memory (RAM)."
    },
    {
      "id": "May23-Q17",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "regulation": "18CSC",
      "qNum": 17,
      "unit": 5,
      "question": "Which one of the following connects high-speed high-bandwidth device to memory subsystem and CPU?",
      "options": [
        "Expansion bus",
        "PCI bus",
        "SCSI bus",
        "External bus"
      ],
      "answerIndex": 1,
      "why": "In standard PC I/O architecture (Silberschatz), the PCI bus connects the CPU-memory subsystem to high-speed, high-bandwidth devices, while expansion buses handle slower peripherals."
    },
    {
      "id": "May23-Q18",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "regulation": "18CSC",
      "qNum": 18,
      "unit": 5,
      "question": "After the completion of DMA transfer, the processor is notified by ________.",
      "options": [
        "Acknowledgement signal",
        "Interrupt signal",
        "WMFC signal",
        "Control signal"
      ],
      "answerIndex": 1,
      "why": "After completing a direct memory access block transfer without CPU intervention, the DMA controller sends an interrupt signal to inform the processor."
    },
    {
      "id": "May23-Q19",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "regulation": "18CSC",
      "qNum": 19,
      "unit": 5,
      "question": "A file is a/an ________ data type.",
      "options": [
        "Abstract",
        "Primitive",
        "Public",
        "Private"
      ],
      "answerIndex": 0,
      "why": "A file is an abstract data type defined by operations (create, open, read, write, reposition, delete) rather than physical storage layout."
    },
    {
      "id": "May23-Q20",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "regulation": "18CSC",
      "qNum": 20,
      "unit": 4,
      "question": "The process of dividing a disk into sectors that the disk controller can read and write, before a disk can store data is known as ________.",
      "options": [
        "Partitioning",
        "Swap space creation",
        "Low level formatting",
        "Fragmentation"
      ],
      "answerIndex": 2,
      "why": "Low-level (physical) formatting divides raw disk tracks into sectors with headers, data areas, and error-correcting trailers so the disk controller can read and write them."
    },
    {
      "id": "Jun23-Q1",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "regulation": "18CSC",
      "qNum": 1,
      "unit": 1,
      "question": "Which of the following is not a real time operating system?",
      "options": [
        "Vx works",
        "Windows CE",
        "RT Linux",
        "Palm OS"
      ],
      "answerIndex": 3,
      "why": "VxWorks, Windows CE, and RTLinux are real-time operating systems, whereas Palm OS is a general-purpose PDA/mobile OS without real-time deadline guarantees."
    },
    {
      "id": "Jun23-Q2",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "regulation": "18CSC",
      "qNum": 2,
      "unit": 2,
      "question": "If a process is executing in its critical section, then no other processes can be executing in its critical section. This condition is called",
      "options": [
        "Race condition",
        "Process exclusion",
        "Mutual exclusion",
        "Starvation"
      ],
      "answerIndex": 2,
      "why": "Mutual exclusion requires that at most one process executes in its critical section for a shared resource at any given time."
    },
    {
      "id": "Jun23-Q3",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "regulation": "18CSC",
      "qNum": 3,
      "unit": 1,
      "question": "A process executes the following code\nfor (i = 0; i < n; i++) fork ( );\nHow many child processes will be created?",
      "options": [
        "n",
        "2n",
        "2n–1",
        "2n+1"
      ],
      "answerIndex": 2,
      "why": "Each of the $n$ loop iterations doubles the total number of processes, producing $2^n$ total processes; subtracting the original parent leaves $2^n - 1$ child processes.",
      "note": "Source prints options B, C, D as '2n', '2n–1', '2n+1' without superscript formatting for 2^n, 2^n - 1, and 2^n + 1."
    },
    {
      "id": "Jun23-Q4",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "regulation": "18CSC",
      "qNum": 4,
      "unit": 2,
      "question": "The time taken to switch between user and kernel nodes of execution be t2, while the time taken to switch between two processes be t1. Which of the following is true?",
      "options": [
        "t1 < t2",
        "t1 > t2",
        "t1 = t2",
        "Cannot say any relation between t1 and t2"
      ],
      "answerIndex": 1,
      "why": "A full process context switch ($t_1$) saves/restores the PCB, swaps memory maps/page tables, and flushes/cools TLB and caches, so it takes strictly longer than a user-kernel mode switch ($t_2$): $t_1 > t_2$.",
      "note": "Source prints 'nodes' instead of 'modes' ('user and kernel nodes of execution')."
    },
    {
      "id": "Jun23-Q5",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "regulation": "18CSC",
      "qNum": 5,
      "unit": 2,
      "question": "Process synchronization can be done on ________.",
      "options": [
        "Software level",
        "Hardware level",
        "Both hardware and software level",
        "Process level"
      ],
      "answerIndex": 2,
      "why": "Synchronization can be implemented at both hardware level (interrupt disabling, Test-and-Set, Compare-and-Swap) and software level (Peterson's algorithm, mutexes, semaphores, monitors)."
    },
    {
      "id": "Jun23-Q6",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "regulation": "18CSC",
      "qNum": 6,
      "unit": 2,
      "question": "Peterson solution is restricted to ________ processes that alternate execution between their critical section and remainder section.",
      "options": [
        "Four",
        "Two",
        "Three",
        "Five"
      ],
      "answerIndex": 1,
      "why": "Classic Peterson's algorithm is a software critical-section solution specifically for two processes ($P_0$ and $P_1$) sharing `flag[2]` and `turn`."
    },
    {
      "id": "Jun23-Q7",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "regulation": "18CSC",
      "qNum": 7,
      "unit": 3,
      "question": "Which of the following is not a condition for deadlock?",
      "options": [
        "Mutual exclusion",
        "Hold and wait",
        "Preemption",
        "Circular wait"
      ],
      "answerIndex": 2,
      "why": "The four Coffman necessary conditions for deadlock are Mutual Exclusion, Hold and Wait, No Preemption (not Preemption), and Circular Wait."
    },
    {
      "id": "Jun23-Q8",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "regulation": "18CSC",
      "qNum": 8,
      "unit": 3,
      "question": "The number of processes that are completed per unit time is called",
      "options": [
        "Throughput",
        "Turnaround time",
        "Response time",
        "CPU utilization"
      ],
      "answerIndex": 0,
      "why": "Throughput is the scheduling metric measuring how many processes finish execution per unit time."
    },
    {
      "id": "Jun23-Q9",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "regulation": "18CSC",
      "qNum": 9,
      "unit": 4,
      "question": "What is compaction?",
      "options": [
        "Technique for overcoming internal fragmentation",
        "Technique for overcoming external fragmentation",
        "Technique for overcoming fatal error",
        "Technique for overcoming page fault"
      ],
      "answerIndex": 1,
      "why": "Compaction relocates allocated memory partitions to group scattered free holes into one large contiguous free block, eliminating external fragmentation."
    },
    {
      "id": "Jun23-Q10",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "regulation": "18CSC",
      "qNum": 10,
      "unit": 4,
      "question": "Smaller page tables are implemented as a set of ________.",
      "options": [
        "Queues",
        "Stacks",
        "Counters",
        "Registers"
      ],
      "answerIndex": 3,
      "why": "Small page tables can be stored directly in dedicated fast hardware registers inside the MMU; larger page tables reside in main memory with PTBR and TLB."
    },
    {
      "id": "Jun23-Q11",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "regulation": "18CSC",
      "qNum": 11,
      "unit": 4,
      "question": "If there are 32 segments, each of size 1 KB, then the logical address should have ________ bits.",
      "options": [
        "13",
        "14",
        "15",
        "16"
      ],
      "answerIndex": 2,
      "why": "$32 = 2^5$ requires $5$ bits for the segment number, and $1\\text{ KB} = 2^{10}\\text{ bytes}$ requires $10$ bits for the offset, giving $5 + 10 = 15$ bits."
    },
    {
      "id": "Jun23-Q12",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "regulation": "18CSC",
      "qNum": 12,
      "unit": 4,
      "question": "A ________ is a continuous virtual memory block with a set length.",
      "options": [
        "Frame",
        "Ram block",
        "Memory frame",
        "Page"
      ],
      "answerIndex": 3,
      "why": "Virtual (logical) memory is divided into fixed-length blocks called pages, whereas physical memory is divided into fixed-length frames."
    },
    {
      "id": "Jun23-Q13",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "regulation": "18CSC",
      "qNum": 13,
      "unit": 4,
      "question": "________ abstracts main memory into an extremely large, uniform array of storage, separating logical memory as viewed by the user from physical memory",
      "options": [
        "Virtual memory",
        "Main memory",
        "Paging",
        "Page table"
      ],
      "answerIndex": 0,
      "why": "Virtual memory separates user-visible logical memory from physical RAM, abstracting memory into a large uniform array of storage."
    },
    {
      "id": "Jun23-Q14",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "regulation": "18CSC",
      "qNum": 14,
      "unit": 4,
      "question": "Page fault occurs when ________.",
      "options": [
        "The page is in the memory",
        "The process enters into blocked state",
        "The process is in ready state",
        "The page is not in the memory"
      ],
      "answerIndex": 3,
      "why": "A page fault trap occurs when a process references a logical page whose valid-invalid bit indicates the page is not currently loaded in physical memory."
    },
    {
      "id": "Jun23-Q15",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "regulation": "18CSC",
      "qNum": 15,
      "unit": 4,
      "question": "When a process is swapped in, its pages are not swapped in all at once. Rather they are swapped in only when the process needs then. This method is called",
      "options": [
        "Busy swapper",
        "Lazy swapper",
        "Smart swapper",
        "Late swapper"
      ],
      "answerIndex": 1,
      "why": "Demand paging uses a lazy swapper (pager) that never brings a page into physical memory until that page is actually needed.",
      "note": "Source prints 'needs then' instead of 'needs them'."
    },
    {
      "id": "Jun23-Q16",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "regulation": "18CSC",
      "qNum": 16,
      "unit": 4,
      "question": "Working set model for page replacement is based on the assumption of ________.",
      "options": [
        "Random access",
        "Modularity",
        "Globalization",
        "Locality"
      ],
      "answerIndex": 3,
      "why": "The working-set model relies on the locality of reference principle: during any execution phase, a process actively accesses a clustered subset of pages."
    },
    {
      "id": "Jun23-Q17",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "regulation": "18CSC",
      "qNum": 17,
      "unit": 4,
      "question": "The ________ is the additional time for the disk to rotate the desired sector to the disk head.",
      "options": [
        "Disk arm",
        "Track",
        "Cylinder",
        "Sector"
      ],
      "answerIndex": 3,
      "why": "The definition describes Rotational latency, which is missing from all four printed options; 'Sector' (Option D) is the closest term in the mis-paired option list.",
      "note": "Source defect: Stem defines 'Rotational latency' (Silberschatz), but all four printed options list physical disk components ('Disk arm', 'Track', 'Cylinder', 'Sector')."
    },
    {
      "id": "Jun23-Q18",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "regulation": "18CSC",
      "qNum": 18,
      "unit": 5,
      "question": "The operating system keeps a small table containing information about all open files is called",
      "options": [
        "Open file table",
        "System table",
        "File table",
        "Directory table"
      ],
      "answerIndex": 0,
      "why": "The OS maintains an in-memory open-file table tracking open files so read/write calls do not have to repeatedly search directory structures on disk."
    },
    {
      "id": "Jun23-Q19",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "regulation": "18CSC",
      "qNum": 19,
      "unit": 5,
      "question": "Free space list cannot be implemented as",
      "options": [
        "Bit map",
        "Grouping",
        "Indexed",
        "Counting"
      ],
      "answerIndex": 2,
      "why": "Free-space management uses bit map (bit vector), linked list, grouping, or counting; indexed is a file-block allocation method rather than a free-space list structure."
    },
    {
      "id": "Jun23-Q20",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "regulation": "18CSC",
      "qNum": 20,
      "unit": 4,
      "question": "Suppose requests have recently arrived for data on cylinders 25, 46, 12 and 3 in order. The read-write head in currently at cylinder 20. If SSTF scheduling in used, then the requests will be serviced in the order.",
      "options": [
        "25, 46, 12, 3",
        "25, 46, 3, 12",
        "3, 12, 25, 46",
        "25, 13, 3, 46"
      ],
      "answerIndex": 3,
      "why": "From 20, nearest is 25 ($|20-25|=5$); from 25, nearest is 12 ($|25-12|=13 < |25-46|=21$); from 12, nearest is 3 ($|12-3|=9$); then 46. True SSTF order is 25, 12, 3, 46 (printed as '25, 13, 3, 46' in option D).",
      "note": "Source typos: Stem prints 'in currently' and 'in used' (for 'is'); Option D prints '25, 13, 3, 46' instead of '25, 12, 3, 46'."
    },
    {
      "id": "Nov24-Q1",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 1,
      "unit": 1,
      "question": "To access the services of the operating system, the interface is provided by the ________",
      "options": [
        "Library",
        "System calls",
        "Assembly instructions",
        "API"
      ],
      "answerIndex": 1,
      "why": "System calls provide the programmatic interface between user-mode processes and operating system kernel services."
    },
    {
      "id": "Nov24-Q2",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 2,
      "unit": 2,
      "question": "Which system call is used by the parent process to wait for the child process to complete?",
      "options": [
        "wait",
        "exec",
        "fork",
        "exit"
      ],
      "answerIndex": 0,
      "why": "The wait() system call suspends the parent process until one of its child processes terminates."
    },
    {
      "id": "Nov24-Q3",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 3,
      "unit": 1,
      "question": "Which scheduler is used to load the processes from secondary memory to main memory?",
      "options": [
        "short-term scheduler",
        "long-term scheduler",
        "medium-term scheduler",
        "CPU scheduler"
      ],
      "answerIndex": 1,
      "why": "The long-term (job) scheduler selects processes from secondary storage (job pool) and loads them into main memory for execution."
    },
    {
      "id": "Nov24-Q4",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 4,
      "unit": 1,
      "question": "Assume we have an application that is performed 80% in parallel. If we run this application in a system with 4 processing cores, then what will be the speedup?",
      "options": [
        "1.6 times",
        "1.8 times",
        "2.25 times",
        "2.5 times"
      ],
      "answerIndex": 3,
      "why": "By Amdahl's Law, $S = \\frac{1}{(1 - p) + p/N} = \\frac{1}{(1 - 0.8) + 0.8/4} = \\frac{1}{0.2 + 0.2} = 2.5$ times."
    },
    {
      "id": "Nov24-Q5",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 5,
      "unit": 2,
      "question": "Where are placed the list of processes that are prepared to be executed and waiting?",
      "options": [
        "Job queue",
        "Ready queue",
        "Execution queue",
        "Process queue"
      ],
      "answerIndex": 1,
      "why": "Processes residing in main memory that are ready and waiting for the CPU are kept in the Ready queue."
    },
    {
      "id": "Nov24-Q6",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 6,
      "unit": 2,
      "question": "When two or more process access a shared memory and then try to change the data is called",
      "options": [
        "critical session",
        "synchronization",
        "race condition",
        "deadlock"
      ],
      "answerIndex": 2,
      "why": "A race condition occurs when multiple processes concurrently access and modify shared data, making the final outcome depend on execution order.",
      "note": "Source paper prints 'two or more process' in stem and 'critical session' (for 'critical section') in Option A."
    },
    {
      "id": "Nov24-Q7",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 7,
      "unit": 2,
      "question": "A process executes the following code:\nfor (i = 0; i < n; i++) fork();\nThe total number of processes (including the first Parent Process) is",
      "options": [
        "$n$",
        "$2^n$",
        "$2^n-1$",
        "$2^n+1$"
      ],
      "answerIndex": 1,
      "why": "Each iteration executes fork(), doubling the number of active processes. After $n$ iterations, there are $2^n$ total processes (including the original parent) and $2^n - 1$ child processes."
    },
    {
      "id": "Nov24-Q8",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 8,
      "unit": 2,
      "question": "-------------is referred to as the collection of data section, text section, stack and memory limits of a process.",
      "options": [
        "process state block",
        "process status block",
        "process control block",
        "process information block"
      ],
      "answerIndex": 2,
      "why": "The Process Control Block (PCB) represents each process in the OS and tracks its state, registers, text/data/stack references, and memory-management limits."
    },
    {
      "id": "Nov24-Q9",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 9,
      "unit": 3,
      "question": "In multiple-processor scheduling, what is the main challenge associated with Load Balancing?",
      "options": [
        "Overloading a single processor",
        "Minimizing context switches",
        "Distributing the workload evenly across all processors",
        "Ensuring all processors run at the same clock speed"
      ],
      "answerIndex": 2,
      "why": "Load balancing in symmetric multiprocessing (SMP) aims to keep the workload evenly distributed across all processors so none sit idle while others are overloaded."
    },
    {
      "id": "Nov24-Q10",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 10,
      "unit": 3,
      "question": "Which CPU scheduling algorithm can result in \"starvation\" of some processes?",
      "options": [
        "First-Come, First-Served (FCFS)",
        "Shortest Job Next (SJN)",
        "Round Robin (RR)",
        "Multilevel Queue Scheduling"
      ],
      "answerIndex": 1,
      "why": "Shortest Job Next (SJN/SJF) can indefinitely postpone (starve) long-burst processes if short-burst processes keep arriving.",
      "note": "SJN (SJF) is the canonical textbook key; note that strict fixed-priority Multilevel Queue Scheduling (Option D) without aging or queue time-slicing can also starve lower-priority queues."
    },
    {
      "id": "Nov24-Q11",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 11,
      "unit": 3,
      "question": "Which of the following is not a necessary condition for a deadlock to occur?",
      "options": [
        "Mutual exclusion",
        "Hold and wait",
        "Preemption",
        "Circular wait"
      ],
      "answerIndex": 2,
      "why": "The four necessary Coffman conditions for deadlock are Mutual exclusion, Hold and wait, No preemption (not Preemption), and Circular wait."
    },
    {
      "id": "Nov24-Q12",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 12,
      "unit": 3,
      "question": "In the context of deadlocks, what is a resource allocation graph used for?",
      "options": [
        "To allocate resources to processes",
        "To detect potential deadlocks",
        "To manage processor scheduling",
        "To determine system throughput"
      ],
      "answerIndex": 1,
      "why": "A Resource Allocation Graph (RAG) models processes, resource types, assignments, and requests as a directed graph to detect cycles and potential deadlocks."
    },
    {
      "id": "Nov24-Q13",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 13,
      "unit": 4,
      "question": "What is the primary purpose of memory management in an operating system?",
      "options": [
        "To maximize CPU usage",
        "To provide efficient disk usage",
        "To allocate and deallocate memory to processes as needed",
        "To manage user input"
      ],
      "answerIndex": 2,
      "why": "Memory management tracks free/used physical memory and dynamically allocates and deallocates memory to processes while protecting address spaces."
    },
    {
      "id": "Nov24-Q14",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 14,
      "unit": 4,
      "question": "In paging, what is a page frame?",
      "options": [
        "A variable-size block of logical memory",
        "A fixed-size block of physical memory",
        "A logical segment of memory",
        "A pointer to the next memory page"
      ],
      "answerIndex": 1,
      "why": "In paging, physical memory is partitioned into fixed-size blocks called frames (page frames), matching the fixed-size pages of logical memory."
    },
    {
      "id": "Nov24-Q15",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 15,
      "unit": 4,
      "question": "Which disk scheduling algorithm is designed to minimize the seek time of read/write head movement?",
      "options": [
        "First-Come, First-Served (FCFS)",
        "Shortest Seek Time First (SSTF)",
        "SCAN (Elevator Algorithm)",
        "Round Robin (RR)"
      ],
      "answerIndex": 1,
      "why": "Shortest Seek Time First (SSTF) always services the pending disk request closest to the current head position, minimizing immediate seek time."
    },
    {
      "id": "Nov24-Q16",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 16,
      "unit": 4,
      "question": "What is thrashing in the context of virtual memory management?",
      "options": [
        "The process of swapping pages to and from disk continuously",
        "The process of executing a page fault",
        "The process of allocating frames to processes",
        "The process of fragmenting memory into non-contiguous sections"
      ],
      "answerIndex": 0,
      "why": "Thrashing occurs when a process lacks enough frames for its working set, causing continuous page swapping between RAM and disk and collapsing CPU utilization."
    },
    {
      "id": "Nov24-Q17",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 17,
      "unit": 5,
      "question": "What is the primary goal of protection in a computer system?",
      "options": [
        "To maximize system performance",
        "To prevent unauthorized access to resources",
        "To enhance system usability",
        "To increase system memory"
      ],
      "answerIndex": 1,
      "why": "Protection enforces internal OS policies to ensure only authorized processes/users can access system resources in permitted ways."
    },
    {
      "id": "Nov24-Q18",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 18,
      "unit": 5,
      "question": "The Principle of Least Privilege in protection mechanisms ensures that",
      "options": [
        "A user has unlimited access to all resources",
        "A user has limited access to all resources",
        "Only administrators have access to all system resources",
        "A user has access to as many resources as possible for flexibility"
      ],
      "answerIndex": 1,
      "why": "The Principle of Least Privilege dictates that programs and users receive only the minimum/limited access rights needed to accomplish their task."
    },
    {
      "id": "Nov24-Q19",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 19,
      "unit": 5,
      "question": "The Access Matrix model is used to",
      "options": [
        "Allocate CPU time to processes",
        "Represent the set of access rights for each user-object pair in a system",
        "Control physical memory allocation",
        "Encrypt data on a storage device"
      ],
      "answerIndex": 1,
      "why": "In the Access Matrix model, rows represent protection domains/users, columns represent objects, and each cell holds the permitted access rights for that pair."
    },
    {
      "id": "Nov24-Q20",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 20,
      "unit": 5,
      "question": "What is the main purpose of user authentication in computer systems?",
      "options": [
        "To restrict user access to high-memory processes",
        "To verify the identity of a user attempting to access a system",
        "To enhance system performance",
        "To encrypt all user data"
      ],
      "answerIndex": 1,
      "why": "Authentication verifies a user's claimed identity (via passwords, tokens, or biometrics) before allowing access to system resources."
    },
    {
      "id": "May25-Q1",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 1,
      "unit": 1,
      "question": "Which among the following is the fastest among all the categories in a memory hierarchy ?",
      "options": [
        "Main memory",
        "L1 Cache memory",
        "CPU registers",
        "Secondary Memory"
      ],
      "answerIndex": 2,
      "why": "CPU registers sit at the top of the memory hierarchy inside the processor core with single-cycle, sub-nanosecond access."
    },
    {
      "id": "May25-Q2",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 2,
      "unit": 1,
      "question": "Device controller informs CPU that it has finished its operation by causing _______.",
      "options": [
        "Interrupt",
        "Message",
        "Information",
        "Command"
      ],
      "answerIndex": 0,
      "why": "A device controller signals I/O completion or error conditions to the CPU by asserting a hardware interrupt."
    },
    {
      "id": "May25-Q3",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 3,
      "unit": 1,
      "question": "Which of the following system calls is used for process creation in Unix-based operating systems?",
      "options": [
        "exec()",
        "fork()",
        "wait()",
        "kill()"
      ],
      "answerIndex": 1,
      "why": "In UNIX/POSIX systems, fork() creates a new child process by duplicating the calling parent process."
    },
    {
      "id": "May25-Q4",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 4,
      "unit": 1,
      "question": "Which of the following memory management techniques does an operating system use to ensure efficient memory utilization?",
      "options": [
        "Paging and Segmentation",
        "Virtualization and Scheduling",
        "Swapping and Pipelining",
        "Multithreading and Synchronization"
      ],
      "answerIndex": 0,
      "why": "Paging and segmentation are memory management schemes that allow non-contiguous allocation and reduce wasted RAM."
    },
    {
      "id": "May25-Q5",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 5,
      "unit": 2,
      "question": "A process can be _______________",
      "options": [
        "Both single threaded and multithreaded",
        "Multithreaded",
        "Single threaded",
        "Stack"
      ],
      "answerIndex": 0,
      "why": "Depending on its design, a process can have a single thread of execution or multiple concurrent threads.",
      "note": "Standard MCQ bank phrasing: 'Both single threaded and multithreaded' indicates a process may be either single-threaded or multithreaded."
    },
    {
      "id": "May25-Q6",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 6,
      "unit": 2,
      "question": "Systems that permit only a single process to execute at any given time are referred to as ________",
      "options": [
        "Uniprogramming systems",
        "Uniprocessing systems",
        "Unitasking systems",
        "Multiprocessing systems"
      ],
      "answerIndex": 0,
      "why": "Uniprogramming systems hold and execute only one program/process in memory at a time, whereas multiprogramming keeps multiple processes resident."
    },
    {
      "id": "May25-Q7",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 7,
      "unit": 2,
      "question": "Which synchronization mechanism allows multiple processes to access a resource while ensuring mutual exclusion?",
      "options": [
        "Semaphore",
        "Deadlock",
        "Context Switching",
        "Paging"
      ],
      "answerIndex": 0,
      "why": "A semaphore (using atomic wait() and signal() operations) synchronizes concurrent processes and enforces mutual exclusion on shared resources."
    },
    {
      "id": "May25-Q8",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 8,
      "unit": 2,
      "question": "In Interprocess Communication (IPC), which of the following methods allows processes to communicate without using shared memory?",
      "options": [
        "Pipes",
        "Semaphores",
        "Mutex Locks",
        "Threads"
      ],
      "answerIndex": 0,
      "why": "Pipes use OS-managed message-passing buffers between processes without requiring shared memory segments."
    },
    {
      "id": "May25-Q9",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 9,
      "unit": 3,
      "question": "Which of the following is NOT a CPU scheduling algorithm?",
      "options": [
        "First-Come, First-Served (FCFS)",
        "Round Robin (RR)",
        "Shortest Remaining Time Next (SRTN)",
        "Least Recently Used (LRU)"
      ],
      "answerIndex": 3,
      "why": "Least Recently Used (LRU) is a page replacement algorithm for virtual memory management, not a CPU scheduling algorithm."
    },
    {
      "id": "May25-Q10",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 10,
      "unit": 3,
      "question": "Select the type of CPU Scheduling algorithm that has a large average waiting time?",
      "options": [
        "First come First Serve (FCFS)",
        "Priority based Scheduling Algorithm",
        "Round Robin Scheduling Algorithm (RR)",
        "Multilevel Feedback Queue Algorithm"
      ],
      "answerIndex": 0,
      "why": "FCFS suffers from the convoy effect when long CPU-bound processes precede short ones, resulting in a large average waiting time.",
      "note": "Layout quirk in source PDF: question stem is printed at the bottom of Page 1 while options (A)-(D) appear at the top of Page 2."
    },
    {
      "id": "May25-Q11",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 11,
      "unit": 3,
      "question": "Which deadlock handling method involves ensuring that at least one of the necessary conditions for deadlock cannot hold?",
      "options": [
        "Deadlock Prevention",
        "Deadlock Avoidance",
        "Deadlock Detection",
        "Recovery from Deadlock"
      ],
      "answerIndex": 0,
      "why": "Deadlock prevention imposes structural constraints so that at least one of the four Coffman conditions (Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait) cannot occur."
    },
    {
      "id": "May25-Q12",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 12,
      "unit": 3,
      "question": "Identify the deadlock handling technique in the Banker's Algorithm.",
      "options": [
        "Deadlock Prevention",
        "Deadlock Avoidance",
        "Deadlock Detection and Recovery",
        "Deadlock Ignorance"
      ],
      "answerIndex": 1,
      "why": "Banker's Algorithm is a deadlock avoidance technique that checks resource allocation safety before granting requests."
    },
    {
      "id": "May25-Q13",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 13,
      "unit": 4,
      "question": "In a paging system, what is the primary function of a page table?",
      "options": [
        "To store executable code of a process",
        "To translate logical addresses to physical addresses",
        "To allocate contiguous memory blocks",
        "To manage file system permissions"
      ],
      "answerIndex": 1,
      "why": "A page table maps each logical page number to its corresponding physical frame number so the MMU can translate logical addresses to physical addresses."
    },
    {
      "id": "May25-Q14",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 14,
      "unit": 4,
      "question": "Which of the following is not a form of memory?",
      "options": [
        "Instruction cache",
        "Instruction register",
        "Instruction opcode",
        "Translation lookaside buffer"
      ],
      "answerIndex": 2,
      "why": "An instruction opcode is a bitfield within an instruction specifying the operation to perform, not a hardware memory storage element."
    },
    {
      "id": "May25-Q15",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 15,
      "unit": 4,
      "question": "In RAID (Redundant Array of Independent Disks), which level provides data mirroring for fault tolerance?",
      "options": [
        "RAID 0",
        "RAID 1",
        "RAID 5",
        "RAID 6"
      ],
      "answerIndex": 1,
      "why": "RAID 1 uses disk mirroring, writing identical copies of data onto two or more drives for fault tolerance."
    },
    {
      "id": "May25-Q16",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 16,
      "unit": 4,
      "question": "The minimum number of page frames that must be allocated to a running process in a virtual memory environment is determined by",
      "options": [
        "The instruction set architecture",
        "Page size",
        "Physical memory size",
        "Number of processes in memory"
      ],
      "answerIndex": 0,
      "why": "The instruction set architecture determines the maximum number of distinct pages a single instruction can reference (e.g., indirect addressing), setting the minimum frames required."
    },
    {
      "id": "May25-Q17",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 17,
      "unit": 5,
      "question": "Which of the following is NOT a common type of program threat?",
      "options": [
        "Trojan Horse",
        "Denial-of-Service (DoS) Attack",
        "Virus",
        "Worm"
      ],
      "answerIndex": 1,
      "why": "In Silberschatz OS security taxonomy, Denial-of-Service (DoS) is classified as a system and network threat rather than a program threat."
    },
    {
      "id": "May25-Q18",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 18,
      "unit": 5,
      "question": "_______ is an approach to restricting system access to authorized users.",
      "options": [
        "Role-based access control",
        "Process-based access control",
        "Job-based access control",
        "None of the mentioned"
      ],
      "answerIndex": 0,
      "why": "Role-Based Access Control (RBAC) restricts system access by assigning permissions to roles and assigning users to appropriate roles."
    },
    {
      "id": "May25-Q19",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 19,
      "unit": 5,
      "question": "What is the primary goal of protection in an operating system?",
      "options": [
        "To prevent hardware failures",
        "To ensure that system resources are used only according to policies",
        "To optimize CPU scheduling algorithms",
        "To speed up program execution"
      ],
      "answerIndex": 1,
      "why": "Protection ensures that every access to system resources by processes and users is controlled strictly according to established security policies."
    },
    {
      "id": "May25-Q20",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 20,
      "unit": 5,
      "question": "Which principle states that programs, users and even the systems be given just enough privileges to perform their task?",
      "options": [
        "Principle of operating system",
        "Principle of least privilege",
        "Principle of process scheduling",
        "None of the mentioned"
      ],
      "answerIndex": 1,
      "why": "The Principle of Least Privilege restricts every subject to only the minimal privileges necessary to complete its intended task."
    },
    {
      "id": "Jul25-Q1",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 1,
      "unit": 1,
      "question": "Which among the following is the fastest among all the categories in a memory hierarchy",
      "options": [
        "Main memory",
        "L1 Cache memory",
        "CPU registers",
        "Secondary Memory"
      ],
      "answerIndex": 2,
      "why": "CPU registers reside directly inside the processor and offer the fastest access speed in the memory hierarchy."
    },
    {
      "id": "Jul25-Q2",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 2,
      "unit": 1,
      "question": "Device controller informs CPU that it has finished its operation by causing _____",
      "options": [
        "Interrupt",
        "Message",
        "Information",
        "Command"
      ],
      "answerIndex": 0,
      "why": "Device controllers signal completion of an I/O transfer to the CPU by triggering a hardware interrupt."
    },
    {
      "id": "Jul25-Q3",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 3,
      "unit": 1,
      "question": "Which among the following service is provided by Operating System to serve the user?",
      "options": [
        "Resource Allocation",
        "Protection and Security",
        "Logging",
        "File System Manipulation"
      ],
      "answerIndex": 3,
      "why": "In Silberschatz's OS services classification, File System Manipulation directly serves user needs, whereas Resource Allocation, Logging (Accounting), and Protection & Security ensure efficient system operation."
    },
    {
      "id": "Jul25-Q4",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 4,
      "unit": 1,
      "question": "In a multiprogramming system, what is the primary goal?",
      "options": [
        "To ensure a single program runs faster",
        "To maximize CPU utilization",
        "To minimize user input",
        "To provide an integrated development environment"
      ],
      "answerIndex": 1,
      "why": "Multiprogramming keeps multiple jobs in memory so that whenever one waits for I/O, the CPU switches to another, maximizing CPU utilization."
    },
    {
      "id": "Jul25-Q5",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 5,
      "unit": 2,
      "question": "The processes that are residing in main memory and are ready and waiting to execute are kept on a list called _____",
      "options": [
        "job queue",
        "ready queue",
        "device queue",
        "process queue"
      ],
      "answerIndex": 1,
      "why": "Processes in main memory that are ready to run and waiting for CPU assignment are stored in the ready queue."
    },
    {
      "id": "Jul25-Q6",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 6,
      "unit": 2,
      "question": "Which of the following two operations are provided by the IPC facility?",
      "options": [
        "write & delete message",
        "delete & receive message",
        "send & receive message",
        "send & delete message"
      ],
      "answerIndex": 2,
      "why": "Message-passing IPC systems provide two core primitives: send(message) and receive(message)."
    },
    {
      "id": "Jul25-Q7",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 7,
      "unit": 2,
      "question": "Which of the following schedulers is the fastest?",
      "options": [
        "Medium Term Scheduler",
        "Job Scheduler",
        "Short Term Scheduler",
        "Long term Scheduler"
      ],
      "answerIndex": 2,
      "why": "The short-term (CPU) scheduler runs every few milliseconds to pick the next ready process for the CPU, so it must be the fastest."
    },
    {
      "id": "Jul25-Q8",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 8,
      "unit": 2,
      "question": "Each process identified and managed via a _____",
      "options": [
        "Process Control Block",
        "Process Identifier",
        "Device Queue",
        "Scheduling ID"
      ],
      "answerIndex": 0,
      "why": "The OS represents and manages each process through its Process Control Block (PCB), which stores its PID, state, registers, and memory info."
    },
    {
      "id": "Jul25-Q9",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 9,
      "unit": 3,
      "question": "What is the main difference between soft real-time systems and hard real-time systems?",
      "options": [
        "Soft real-time systems can miss deadlines occasionally without severe consequences, whereas hard real-time systems must meet all deadlines.",
        "Soft real-time systems guarantee that processes will be given preference over noncritical processes, whereas hard real-time systems guarantee deadline adherence.",
        "Hard real-time systems provide no guarantee as to when a critical real-time process will be scheduled, while soft real-time systems guarantee deadline adherence.",
        "Soft real-time systems and hard real-time systems have no significant differences in scheduling."
      ],
      "answerIndex": 0,
      "why": "Hard real-time systems require strict guarantee that critical tasks complete on time, whereas soft real-time systems tolerate occasional deadline misses without catastrophic failure."
    },
    {
      "id": "Jul25-Q10",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 10,
      "unit": 3,
      "question": "What does the term \"throughput\" mean in scheduling terms?",
      "options": [
        "The number of processes completed per unit time",
        "The amount of time the CPU is idle",
        "The total time a process spends in the system",
        "The total time taken from process submission to completion"
      ],
      "answerIndex": 0,
      "why": "Throughput is the number of processes that complete execution per unit of time (e.g., jobs/second); options (C) and (D) describe turnaround time."
    },
    {
      "id": "Jul25-Q11",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 11,
      "unit": 3,
      "question": "Regarding the Multilevel Queue Scheduling algorithm, which of the following is true?",
      "options": [
        "Processes are permanently assigned to a queue",
        "Each queue has its own scheduling algorithm",
        "Processes can move between queues",
        "Both a and b"
      ],
      "answerIndex": 3,
      "why": "In Multilevel Queue Scheduling (unlike Multilevel Feedback Queue), processes are permanently assigned to a specific queue, and each queue has its own scheduling algorithm."
    },
    {
      "id": "Jul25-Q12",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 12,
      "unit": 3,
      "question": "In the deadlock system model, what is meant by \"mutual exclusion\"?",
      "options": [
        "Processes hold resources while waiting for additional resources.",
        "Resources cannot be forcibly taken from processes holding them.",
        "Only one process can use a resource at a time.",
        "A circular chain of processes exists, each holding a resource the next process needs."
      ],
      "answerIndex": 2,
      "why": "Mutual exclusion means at least one resource is non-sharable, so only one process can use that resource instance at any given time."
    },
    {
      "id": "Jul25-Q13",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 13,
      "unit": 4,
      "question": "Which of the following page replacement algorithms suffers from Belady's anomaly?",
      "options": [
        "FIFO",
        "LRU",
        "Optimal Page Replacement",
        "Both LRU and FIFO"
      ],
      "answerIndex": 0,
      "why": "FIFO is not a stack algorithm and can suffer from Belady's anomaly (more frames causing more page faults); LRU and Optimal are stack algorithms."
    },
    {
      "id": "Jul25-Q14",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 14,
      "unit": 4,
      "question": "Which of the following statements is false?",
      "options": [
        "Virtual memory implements the translation of a program's address space into physical memory address space",
        "Virtual memory reduces the degree of multiprogramming",
        "Virtual memory allows each program to exceed the size of the primary memory",
        "Virtual memory leads to/increases the context switching overhead"
      ],
      "answerIndex": 1,
      "why": "Virtual memory increases (not reduces) the degree of multiprogramming because only active pages of each process need to be kept in physical RAM.",
      "note": "Source PDF prints 'leads to/increases' in option (D)."
    },
    {
      "id": "Jul25-Q15",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 15,
      "unit": 4,
      "question": "Which of the following is/are the strengths of virtual memory segmentation techniques used in memory management.\ni) No internal fragmentation\nii) A higher degree of multiprogramming\niii) More efficient to use of main memory\niv) Large virtual address space\nv) Protection and sharing support",
      "options": [
        "i, ii, iii and iv only",
        "i, ii, iii and v only",
        "i, ii, iv and v only",
        "ii, iii, iv and v only"
      ],
      "answerIndex": 2,
      "why": "Per Stallings' comparison of virtual memory techniques, segmentation strengths are no internal fragmentation (i), higher degree of multiprogramming (ii), large virtual address space (iv), and protection/sharing support (v); variable-sized segments suffer external fragmentation rather than optimal main memory utilization.",
      "note": "Source PDF prints 'iii) More efficient to use of main memory'."
    },
    {
      "id": "Jul25-Q16",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 16,
      "unit": 4,
      "question": "Consider a machine with 64 MB physical memory and a 32-bit virtual address space. If the page size is 4KB, what is the approximate size of the page table?",
      "options": [
        "2 MB",
        "8 MB",
        "16 MB",
        "24 MB"
      ],
      "answerIndex": 0,
      "why": "Virtual pages = $2^{32} / 2^{12} = 2^{20}$ entries. Physical frames = $64\\text{ MB} / 4\\text{ KB} = 2^{26} / 2^{12} = 2^{14}$ frames (14 bits, rounded to 2 bytes per PTE). Page table size = $2^{20} \\times 2\\text{ B} = 2\\text{ MB}$.",
      "note": "Assumes 2-byte (16-bit) PTE since 14 frame bits fit in 2 bytes; a 4-byte PTE would give 4 MB, which is not among options A-D."
    },
    {
      "id": "Jul25-Q17",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 17,
      "unit": 5,
      "question": "For system protection, a process should access _____",
      "options": [
        "all the resources",
        "only those resources for which it has authorization",
        "few resources but authorization is not required",
        "all of the mentioned"
      ],
      "answerIndex": 1,
      "why": "Under the need-to-know / least-privilege principle, a process must only access resources for which it holds explicit authorization."
    },
    {
      "id": "Jul25-Q18",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 18,
      "unit": 5,
      "question": "Which one of the following is capability based protection system?",
      "options": [
        "hydra",
        "cambridge CAP system",
        "both hydra and cambridge CAP system",
        "none of the mentioned"
      ],
      "answerIndex": 2,
      "why": "Both the Hydra OS (Carnegie Mellon) and the Cambridge CAP computer are classic capability-based protection architectures."
    },
    {
      "id": "Jul25-Q19",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 19,
      "unit": 5,
      "question": "Access matrix model for user authentication contains _____",
      "options": [
        "a list of objects",
        "a list of domains",
        "a function which returns an object's type",
        "All of the mentioned"
      ],
      "answerIndex": 3,
      "why": "The Access Matrix protection model encompasses domains (rows), objects (columns), and access/type functions defining rights for each domain-object pair."
    },
    {
      "id": "Jul25-Q20",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 20,
      "unit": 5,
      "question": "The pattern that can be used to identify a virus is known as _____",
      "options": [
        "stealth",
        "virus signature",
        "armoured",
        "multipartite"
      ],
      "answerIndex": 1,
      "why": "Antivirus scanners detect known viruses by searching files/memory for a characteristic byte pattern called a virus signature."
    },
    {
      "id": "Nov25-Q1",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 1,
      "unit": 1,
      "question": "A program in execution is called as _____.",
      "options": [
        "Multi-process",
        "Thread",
        "Multithread",
        "Process"
      ],
      "answerIndex": 3,
      "why": "A program is a passive file on disk, whereas a program loaded into memory and executing is an active entity called a process."
    },
    {
      "id": "Nov25-Q2",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 2,
      "unit": 1,
      "question": "_____ is a software-generated interrupt caused either by an error or a user request.",
      "options": [
        "Interpreter",
        "Except",
        "Process Abort",
        "Trap"
      ],
      "answerIndex": 3,
      "why": "A trap is a software-generated interrupt triggered by an execution error (e.g., division by zero) or a user system-call instruction.",
      "note": "Source PDF prints 'Except' (likely truncated 'Exception') in Option (B)."
    },
    {
      "id": "Nov25-Q3",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 3,
      "unit": 1,
      "question": "_____ program loads operating system kernel and starts execution.",
      "options": [
        "Virtualization",
        "Bootstrap",
        "Docker",
        "Application"
      ],
      "answerIndex": 1,
      "why": "The bootstrap program (firmware/ROM) initializes hardware, locates the OS kernel on disk, loads it into RAM, and starts execution."
    },
    {
      "id": "Nov25-Q4",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 4,
      "unit": 1,
      "question": "Device controller informs CPU that it has finished its operation by causing _____.",
      "options": [
        "Interrupt",
        "Input Output system trigger",
        "Service Request",
        "Segment"
      ],
      "answerIndex": 0,
      "why": "A device controller notifies the CPU of completed I/O operations by raising a hardware interrupt."
    },
    {
      "id": "Nov25-Q5",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 5,
      "unit": 2,
      "question": "When several processes access the same data concurrently and the outcome of the execution depends on the particular order in which the access takes place, is called?",
      "options": [
        "race condition",
        "dynamic condition",
        "essential condition",
        "critical condition"
      ],
      "answerIndex": 0,
      "why": "A race condition occurs when concurrent processes manipulate shared data and the outcome depends on the exact interleaving order."
    },
    {
      "id": "Nov25-Q6",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 6,
      "unit": 2,
      "question": "Peterson's solution for process synchronization is restricted to _____.",
      "options": [
        "2 Processes",
        "Multiple processes",
        "1 Process",
        "Multiple processes and multi core"
      ],
      "answerIndex": 0,
      "why": "Classic Peterson's algorithm is a software mutual-exclusion solution designed strictly for two cooperating processes ($P_0$ and $P_1$)."
    },
    {
      "id": "Nov25-Q7",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 7,
      "unit": 2,
      "question": "_____ is a type of semaphore that does not specify the order in which processes are removed from its waiting queue.",
      "options": [
        "Weak semaphore",
        "Strong semaphore",
        "n-ary semaphore",
        "Count based semaphore"
      ],
      "answerIndex": 0,
      "why": "A strong semaphore guarantees FIFO removal from its waiting queue, whereas a weak semaphore does not specify the removal order."
    },
    {
      "id": "Nov25-Q8",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 8,
      "unit": 2,
      "question": "_____ is a mechanism used to synchronize access to a resource.",
      "options": [
        "Mutex",
        "Syncex",
        "Flagging",
        "Paging"
      ],
      "answerIndex": 0,
      "why": "A mutex (mutual exclusion lock) is a synchronization primitive protecting shared resources so only one thread/process enters the critical section at a time."
    },
    {
      "id": "Nov25-Q9",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 9,
      "unit": 3,
      "question": "10 different processes are running on a workstation. Idle processes are waiting for an input event in the input queue. Busy processes are scheduled with the Round-Robin time sharing method. Which of the following quantum times is the best value for short response times, if the processes have a short runtime?",
      "options": [
        "tQ = 15 ms",
        "tQ = 40 ms",
        "tQ = 50 ms",
        "tQ = 45 ms"
      ],
      "answerIndex": 0,
      "why": "In Round-Robin scheduling, a smaller time quantum ($t_Q = 15\\text{ ms}$, the smallest option) reduces waiting time between turns and gives the shortest interactive response time."
    },
    {
      "id": "Nov25-Q10",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 10,
      "unit": 3,
      "question": "Short-term scheduler is also called as _____.",
      "options": [
        "CPU scheduler",
        "dispatcher",
        "job scheduler",
        "Load balancer"
      ],
      "answerIndex": 0,
      "why": "The short-term scheduler selects which ready process runs next on the CPU and is also called the CPU scheduler (the dispatcher performs the context switch afterwards)."
    },
    {
      "id": "Nov25-Q11",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 11,
      "unit": 3,
      "question": "Which of the following is NOT a necessary condition for a deadlock to occur in an operating system?",
      "options": [
        "Progress and Fairness",
        "Mutual Exclusion",
        "Hold and Wait",
        "Circular Wait"
      ],
      "answerIndex": 0,
      "why": "The four Coffman necessary conditions are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait; Progress and Fairness is not a deadlock condition."
    },
    {
      "id": "Nov25-Q12",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 12,
      "unit": 3,
      "question": "In the Bounded Buffer problem, what is the role of the counting semaphores empty and full?",
      "options": [
        "empty tracks available slots, full tracks occupied slots items",
        "empty tracks available items, full tracks available slots.",
        "empty tracks occupied slots, full tracks occupied items.",
        "empty tracks occupied items, full tracks available slots."
      ],
      "answerIndex": 0,
      "why": "In Producer-Consumer (Bounded Buffer), empty (initialized to $n$) counts empty buffer slots, while full (initialized to $0$) counts filled/occupied slots.",
      "note": "Source PDF prints redundant 'items' at the end of Option (A): 'empty tracks available slots, full tracks occupied slots items'."
    },
    {
      "id": "Nov25-Q13",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 13,
      "unit": 4,
      "question": "A page fault occurs _____.",
      "options": [
        "when the page is not in memory",
        "when the page is in the memory",
        "when the page enters the blocked state",
        "when the page enters a ready state"
      ],
      "answerIndex": 0,
      "why": "A page fault trap occurs when a process accesses a virtual page whose page-table entry is marked invalid (the page is not currently in main memory)."
    },
    {
      "id": "Nov25-Q14",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 14,
      "unit": 4,
      "question": "_____ is a storage structure consisting of information about a file.",
      "options": [
        "File Control Block",
        "Process Control Block",
        "Page block",
        "Directory Block"
      ],
      "answerIndex": 0,
      "why": "A File Control Block (FCB, e.g., an inode in UNIX) stores file metadata including permissions, ownership, size, timestamps, and disk block pointers."
    },
    {
      "id": "Nov25-Q15",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 15,
      "unit": 4,
      "question": "_____ is a data structure used in memory management that stores information about virtual memory pages, including a valid-invalid bit.",
      "options": [
        "Page table",
        "Device status table",
        "Heap",
        "Stack"
      ],
      "answerIndex": 0,
      "why": "A page table maps virtual page numbers to physical frame numbers and stores per-page metadata such as valid-invalid and protection bits."
    },
    {
      "id": "Nov25-Q16",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 16,
      "unit": 4,
      "question": "_____ strategy chooses the largest available hole that is big enough for the requested process.",
      "options": [
        "Worst fit",
        "Best fit",
        "Average fit",
        "First fit"
      ],
      "answerIndex": 0,
      "why": "Worst fit allocates the largest free memory hole so the remaining leftover hole is as large as possible."
    },
    {
      "id": "Nov25-Q17",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 17,
      "unit": 5,
      "question": "_____ contains the set of operations that a process executing in Domain k can invoke on Object l.",
      "options": [
        "Access(k,l)",
        "Row(k,l)",
        "Column(k,l)",
        "Dom(k,l)"
      ],
      "answerIndex": 0,
      "why": "In the Access Matrix model, cell $Access(k, l)$ specifies the set of operations a process executing in domain $D_k$ can invoke on object $O_l$."
    },
    {
      "id": "Nov25-Q18",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 18,
      "unit": 5,
      "question": "A _____ is a hidden access point in a program that allows an attacker to bypass security measures.",
      "options": [
        "trap door",
        "ransom ware",
        "spyware",
        "trojan horse"
      ],
      "answerIndex": 0,
      "why": "A trap door (backdoor) is a secret entry point left in software or hardware that lets an attacker bypass standard authentication or security controls."
    },
    {
      "id": "Nov25-Q19",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 19,
      "unit": 5,
      "question": "_____ are standalone programs that self-replicate and spread across networks, often using a mechanism to spawn new processes.",
      "options": [
        "worms",
        "spawns",
        "virus",
        "spyware"
      ],
      "answerIndex": 0,
      "why": "Worms are standalone self-replicating programs that propagate over networks and spawn new copies/processes across hosts without needing a host file."
    },
    {
      "id": "Nov25-Q20",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "regulation": "21CSC202J",
      "qNum": 20,
      "unit": 5,
      "question": "_____ is a form of firewall that controls input/output or system calls of an application or service.",
      "options": [
        "Application proxy firewall",
        "Personal firewall",
        "Two way firewall",
        "Private firewall"
      ],
      "answerIndex": 0,
      "why": "An application proxy (application-level) firewall understands application protocols and controls I/O or system calls for specific applications or services."
    }
  ],
  "pyqBank": [
    {
      "id": "May23-Q21",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "qNum": "Q21",
      "part": "B",
      "unit": 1,
      "marks": 4,
      "question": "Define process and explain the process states with neat diagram.",
      "outline": "Process: a program in execution, consisting of text, data, heap, stack sections and a Process Control Block (PCB). 5 States: (1) New — process is being created; (2) Ready — loaded and waiting to be assigned to a processor; (3) Running — instructions are executing on CPU; (4) Waiting/Blocked — waiting for an event such as I/O completion or signal; (5) Terminated — finished execution. Show key transitions (admitted, scheduler dispatch, interrupt/time-slice, I/O or event wait, I/O or event completion, exit) with a neat 5-state transition diagram."
    },
    {
      "id": "May23-Q22",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "qNum": "Q22",
      "part": "B",
      "unit": 3,
      "marks": 4,
      "question": "Explain the priority scheduling algorithm with suitable example and write the pros and cons.",
      "outline": "Each process is assigned a priority; CPU is allocated to the ready process with the highest priority (either preemptive or non-preemptive; equal priorities resolved via FCFS). Illustrate with a 3- or 4-process table, Gantt chart, and Avg WT/TAT calculation. Pros: critical/urgent tasks execute immediately; simple to implement. Cons: starvation (indefinite blocking) of low-priority processes, solved using aging (gradually raising priority over time)."
    },
    {
      "id": "May23-Q23",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "qNum": "Q23",
      "part": "B",
      "unit": 2,
      "marks": 4,
      "question": "Explain Peterson's solution for achieving mutual exclusion.",
      "outline": "Software critical-section algorithm for two processes ($P_i$ and $P_j$) sharing `boolean flag[2]` (initially false) and `int turn`. Entry section for $P_i$: `flag[i] = true; turn = j; while (flag[j] && turn == j);`. Critical section follows, then exit section: `flag[i] = false;`. Explain how it satisfies all 3 requirements: Mutual Exclusion (`turn` cannot equal both `i` and `j`), Progress, and Bounded Waiting (at most one entry by $P_j$ before $P_i$ enters)."
    },
    {
      "id": "May23-Q24",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "qNum": "Q24",
      "part": "B",
      "unit": 4,
      "marks": 4,
      "question": "What is paging? Discuss basic paging technique in detail.",
      "outline": "Non-contiguous memory management scheme that eliminates external fragmentation by dividing physical memory into fixed-size frames and logical memory into same-size pages. CPU generates logical address $(p, d)$: page number $p$ indexes the page table to obtain frame number $f = \\text{PT}[p]$, combined with offset $d$ to form physical address $(f, d)$. Draw the address-translation hardware diagram and mention PTBR and TLB caching."
    },
    {
      "id": "May23-Q25",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "qNum": "Q25",
      "part": "B",
      "unit": 4,
      "marks": 5,
      "question": "Discuss the difference between internal and external fragmentation.",
      "outline": "Compare internal vs external fragmentation across 4 points: (1) Definition — unused memory inside an allocated block vs scattered free holes between allocated blocks; (2) Cause — fixed-size partitions/pages larger than needed vs variable-size contiguous allocation and deallocation; (3) Examples — last page slack in paging / fixed partitioning vs variable partitioning; (4) Remedies — smaller block sizes / dynamic partitioning vs compaction, paging, or segmentation.",
      "note": "Marks column in PYQ May 2023 prints '5' instead of '4' on Q25."
    },
    {
      "id": "May23-Q26",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "qNum": "Q26",
      "part": "B",
      "unit": 3,
      "marks": 4,
      "question": "Describe, using a good example, the effects of changing the Round Robin scheduling algorithms time quantum from fixed small number to fixed large number.",
      "outline": "Round Robin performance is governed by time quantum $q$: (1) Very small $q$ causes excessive context switches, high dispatcher overhead, and reduced effective throughput (though fast response time). (2) Very large $q$ (exceeding maximum burst time) causes Round Robin to degenerate into FCFS with fewer context switches, poorer interactive response, and convoy effect. Rule of thumb: ~80% of CPU bursts should be shorter than $q$. Demonstrate with an example (e.g. $P_1=10, P_2=2, P_3=2$ at $q=1$ vs $q=12$)."
    },
    {
      "id": "May23-Q27",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "qNum": "Q27",
      "part": "B",
      "unit": 4,
      "marks": 4,
      "question": "What is virtual memory? How it is implemented? Explain.",
      "outline": "Virtual memory separates user logical memory from physical RAM so programs larger than available physical memory can execute and multiprogramming degree increases. Implemented via Demand Paging (or Demand Segmentation): page table valid-invalid bit tracks residency, non-resident access triggers a page-fault trap to the OS, the missing page is fetched from backing store/swap space into a free frame (or evicted frame chosen by FIFO/LRU/Optimal), and the instruction restarts."
    },
    {
      "id": "May23-Q28a",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "qNum": "Q28a",
      "part": "C",
      "unit": 1,
      "marks": 12,
      "pairGroup": "May23-Q28",
      "question": "Describe the features of the following types of operating systems structures.\n(i) Layered approach\n(ii) Micro kernel system structure",
      "outline": "(i) Layered approach (6M): OS is organized as hierarchical layers $0..N$ (Layer 0 = hardware, Layer $N$ = UI); each layer invokes services only from lower layers. Pros: modularity, easier debugging/verification. Cons: difficulty defining strict non-circular layers and function-call overhead across layers. (ii) Microkernel structure (6M): Removes non-essential components from kernel into user-space servers, keeping only minimal IPC, basic scheduling, and low-level memory management in kernel mode. Pros: high reliability, fault isolation, security, easier extensibility/portability. Cons: performance overhead from user-kernel IPC message passing."
    },
    {
      "id": "May23-Q28b",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "qNum": "Q28b",
      "part": "C",
      "unit": 2,
      "marks": 12,
      "pairGroup": "May23-Q28",
      "question": "Describe the fields in Process Control Block (PCB). What is context switch overhead? Explain with neat sketch.",
      "outline": "PCB fields: Process state, Process ID (PID), Program Counter, CPU registers, CPU scheduling information (priority, queue pointers), Memory-management information (base/limit, page/segment tables), Accounting information (CPU time, limits), I/O status information (open files, allocated devices). Context switch: kernel saves state of outgoing process into its PCB and loads saved state of incoming process from its PCB. Context switch overhead: pure non-productive CPU idle time during switching plus indirect cache/TLB cold misses. Draw neat timing diagram showing $P_0$ <-> $P_1$ state save/reload via PCB0 and PCB1."
    },
    {
      "id": "May23-Q29a",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "qNum": "Q29a",
      "part": "C",
      "unit": 3,
      "marks": 12,
      "pairGroup": "May23-Q29",
      "question": "Suppose the following processes arrive for execution at the times indicated. Each process will run the listed amount of time, in answering the questions use non-preemptive scheduling.\nProcess | Arrival time | Burst time\nP1 | 0.0 | 12\nP2 | 0.4 | 6\nP3 | 0.7 | 3\nP4 | 1.0 | 1\n(i) Find the average waiting time and turnaround time for these process with the FCFS scheduling algorithm\n(ii) Find the average waiting time and turnaround time for these process with SJF scheduling algorithm",
      "outline": "(i) Non-preemptive FCFS (order P1 -> P2 -> P3 -> P4): Gantt P1[0.0-12.0] | P2[12.0-18.0] | P3[18.0-21.0] | P4[21.0-22.0]. P1: CT=12.0, TAT=12.0, WT=0.0; P2: CT=18.0, TAT=17.6, WT=11.6; P3: CT=21.0, TAT=20.3, WT=17.3; P4: CT=22.0, TAT=21.0, WT=20.0. Avg TAT = 70.9 / 4 = 17.725, Avg WT = 48.9 / 4 = 12.225. (ii) Non-preemptive SJF: At t=0.0 only P1 is present -> P1[0.0-12.0]. At t=12.0, P2(6), P3(3), P4(1) have all arrived -> order P4 -> P3 -> P2. Gantt P1[0.0-12.0] | P4[12.0-13.0] | P3[13.0-16.0] | P2[16.0-22.0]. P1: CT=12.0, TAT=12.0, WT=0.0; P4: CT=13.0, TAT=12.0, WT=11.0; P3: CT=16.0, TAT=15.3, WT=12.3; P2: CT=22.0, TAT=21.6, WT=15.6. Avg TAT = 60.9 / 4 = 15.225, Avg WT = 38.9 / 4 = 9.725."
    },
    {
      "id": "May23-Q29b",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "qNum": "Q29b",
      "part": "C",
      "unit": 3,
      "marks": 12,
      "pairGroup": "May23-Q29",
      "question": "Explain in detail about rate monotonic scheduling and earliest deadline first scheduling with suitable example.",
      "outline": "Real-time scheduling for periodic tasks $(p_i, t_i, d_i = p_i)$. Rate Monotonic Scheduling (RMS): static priority inversely proportional to period $p_i$ (shorter period = higher priority); Liu & Layland utilization bound $U = \\sum (t_i/p_i) \\le n(2^{1/n}-1)$ (for $n=2$, $0.828$). Example: $P_1(p=50, t=20), P_2(p=100, t=35) \\implies U = 0.75 \\le 0.828$ (schedulable). Earliest Deadline First (EDF): dynamic priority assigned to process with earliest deadline; theoretical utilization bound $U \\le 1.0$. Show case $P_1(50, 25), P_2(80, 35)$ ($U=0.9375$) where RMS misses deadline while EDF schedules both cleanly."
    },
    {
      "id": "May23-Q30a",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "qNum": "Q30a",
      "part": "C",
      "unit": 2,
      "marks": 12,
      "pairGroup": "May23-Q30",
      "question": "Describe a solution to the dining philosopher problem so that no race condition arises.",
      "outline": "5 philosophers share 5 chopsticks (`chopstick[5]`). Picking up left then right simultaneously causes deadlock. Deadlock- and race-free solutions: (1) Semaphore/Monitor state-array approach (`state[5] = {THINKING, HUNGRY, EATING}`, `mutex = 1`, `self[5] = 0`; `test(i)` checks `state[i]==HUNGRY && state[(i+4)%5]!=EATING && state[(i+1)%5]!=EATING` before allowing `EATING`), OR (2) Asymmetric pickup (odd philosophers pick left-then-right, even pick right-then-left), OR (3) Limit seated philosophers to at most 4. Write full `take_forks(i)`, `put_forks(i)`, and `test(i)` pseudocode."
    },
    {
      "id": "May23-Q30b",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "qNum": "Q30b",
      "part": "C",
      "unit": 3,
      "marks": 12,
      "pairGroup": "May23-Q30",
      "isOptionalBackup": true,
      "question": "Consider the following snapshot\nProcess | Allocate (A B C D) | Max (A B C D) | Available (A B C D)\nP0 | 0 0 1 2 | 0 0 1 2 | 1 5 2 0\nP1 | 1 0 0 0 | 1 7 5 0 |\nP2 | 1 3 5 4 | 2 3 5 6 |\nP3 | 0 6 3 2 | 0 6 5 2 |\nP4 | 0 0 1 4 | 0 6 5 6 |\nAnswer the following using bankers algorithm\n(i) What are the contents of matrix need?\n(ii) Is the system in safe state?\n(iii) If request for P1 arrives for (0, 4, 2, 0).",
      "outline": "(i) Need = Max - Allocate: P0=[0,0,0,0], P1=[0,7,5,0], P2=[1,0,0,2], P3=[0,0,2,0], P4=[0,6,4,2]. (ii) Safety check from Work=[1,5,2,0]: P0 ([0,0,0,0]<=[1,5,2,0]) -> Work=[1,5,3,2]; P2 ([1,0,0,2]<=[1,5,3,2]) -> Work=[2,8,8,6]; P1 ([0,7,5,0]<=[2,8,8,6]) -> Work=[3,8,8,6]; P3 ([0,0,2,0]<=[3,8,8,6]) -> Work=[3,14,11,8]; P4 ([0,6,4,2]<=[3,14,11,8]) -> Work=[3,14,12,12]. YES, Safe State; safe sequence <P0, P2, P1, P3, P4> (also <P0, P2, P3, P1, P4>, etc.). (iii) Request1=(0,4,2,0) <= Need1=(0,7,5,0) and <= Available=(1,5,2,0). Pretend allocate: Available'=[1,1,0,0], Alloc1'=[1,4,2,0], Need1'=[0,3,3,0]. Safety run: P0->[1,1,1,2], P2->[2,4,6,6], P1->[3,8,8,6], P3->[3,14,11,8], P4->[3,14,12,12]. YES, request CAN be granted immediately; safe sequence <P0, P2, P1, P3, P4>."
    },
    {
      "id": "May23-Q31a",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "qNum": "Q31a",
      "part": "C",
      "unit": 4,
      "marks": 12,
      "pairGroup": "May23-Q31",
      "question": "Explain the following allocation algorithm with example\n(i) First fit\n(ii) Best fit\n(iii) Worst fit",
      "outline": "Dynamic contiguous memory allocation strategies for placing processes into variable-sized holes: (i) First Fit — allocate the first hole large enough (fast, leaves small holes near start); (ii) Best Fit — scan all holes and allocate the smallest hole >= request (minimizes immediate waste, produces tiny unusable slivers); (iii) Worst Fit — scan all holes and allocate the largest hole (leaves larger leftover hole). Illustrate all three using holes [100, 500, 200, 300, 600] KB and processes [212, 417, 112, 426] KB (showing Best Fit fits all 4 while First Fit and Worst Fit leave 426 KB unallocated)."
    },
    {
      "id": "May23-Q31b",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "qNum": "Q31b",
      "part": "C",
      "unit": 4,
      "marks": 12,
      "pairGroup": "May23-Q31",
      "question": "Consider the following reference strings\n1, 2, 3, 4, 5, 3, 4, 1, 6, 7, 8, 7, 8, 9, 7, 8, 9, 5, 4, 5, 4, 2\nHow many page faults would occur for the following replacement algorithm, assuming four and six frames respectively?\n(i) LRU page replacement\n(ii) FIFO page replacement",
      "outline": "22 references: [1,2,3,4,5,3,4,1,6,7,8,7,8,9,7,8,9,5,4,5,4,2]. Case 1 (4 frames): (i) LRU -> 13 page faults (9 hits, hit ratio 9/22 = 40.91%); (ii) FIFO -> 13 page faults (9 hits, hit ratio 9/22 = 40.91%). Case 2 (6 frames): (i) LRU -> 12 page faults (10 hits, hit ratio 10/22 = 45.45%); (ii) FIFO -> 10 page faults (12 hits, hit ratio 12/22 = 54.55%). Show full frame-by-frame trace table for all 4 runs."
    },
    {
      "id": "May23-Q32a",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "qNum": "Q32a",
      "part": "C",
      "unit": 4,
      "marks": 12,
      "pairGroup": "May23-Q32",
      "question": "State and explain FCFS, SSTF and SCAN disk scheduling with example.",
      "outline": "Define seek time and rotational latency, then explain each algorithm with a standard 0-199 example (e.g., head=53, queue=[98, 183, 37, 122, 14, 124, 65, 67]): (1) FCFS — services requests strictly in arrival order (simple, no starvation, high seek = 640); (2) SSTF — picks closest cylinder to current head (lower seek = 236, can starve distant requests); (3) SCAN (Elevator) — sweeps toward one disk boundary servicing requests along the way, reverses at the end (bounded wait, seek = 236 toward 0 or 331 toward 199).",
      "note": "Theory/open-example question without a fixed queue in the paper (unlike Jun23-Q32a and 2024-2025 disk numericals)."
    },
    {
      "id": "May23-Q32b",
      "paper": "May 2023",
      "paperCode": "18CSC266J",
      "qNum": "Q32b",
      "part": "C",
      "unit": 5,
      "marks": 12,
      "pairGroup": "May23-Q32",
      "question": "What are the various disk space allocation methods? Explain any two in detail.",
      "outline": "Three main disk space allocation methods: (1) Contiguous allocation, (2) Linked allocation (and FAT), (3) Indexed allocation (single-level, multi-level, combined Unix inode). Explain any two in detail with block/directory diagrams, random vs sequential access complexity, external/internal fragmentation, pointer overhead, and pros/cons."
    },
    {
      "id": "Jun23-Q21",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "qNum": "Q21",
      "part": "B",
      "unit": 1,
      "marks": 4,
      "question": "Discuss the role of operating system from different perspective.",
      "outline": "Two perspectives: (1) User View — depends on interface: PC users prioritize ease of use and responsiveness; mainframe/minicomputer users share resources fairly; workstation users balance dedicated + networked resources; handheld/embedded systems optimize battery and UI simplicity. (2) System View — OS acts as a Resource Allocator (managing CPU time, memory, file storage, I/O devices cleanly and fairly) and a Control Program (supervising program execution to prevent errors and improper hardware use)."
    },
    {
      "id": "Jun23-Q22",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "qNum": "Q22",
      "part": "B",
      "unit": 2,
      "marks": 4,
      "question": "What do you mean by operating processes? Describe its four advantages.",
      "outline": "Refers to cooperating processes (printed as 'operating processes'): processes that can affect or be affected by other processes via shared memory or message passing. Four advantages (Silberschatz): (1) Information sharing — multiple users/processes access the same files or data; (2) Computation speedup — breaking a task into subtasks running in parallel on multicore CPUs; (3) Modularity — dividing system functions into separate communicating processes/threads; (4) Convenience — a user working on multiple tasks concurrently (editing, music, compiling).",
      "note": "Source prints 'operating processes' instead of 'cooperating processes'."
    },
    {
      "id": "Jun23-Q23",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "qNum": "Q23",
      "part": "B",
      "unit": 2,
      "marks": 4,
      "question": "What do you mean by PCB? Where it is used? What are its contents?",
      "outline": "PCB (Process Control Block) is the kernel data structure representing each active process. Where used: stored in ready/device/waiting queues and read/updated by the scheduler and dispatcher during every context switch. Contents: Process state, PID, Program Counter, CPU registers, CPU scheduling info, Memory-management info, Accounting info, and I/O status info."
    },
    {
      "id": "Jun23-Q24",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "qNum": "Q24",
      "part": "B",
      "unit": 3,
      "marks": 4,
      "question": "Give difference between job scheduling and CPU scheduling.",
      "outline": "Compare Long-Term Scheduler (Job Scheduler) vs Short-Term Scheduler (CPU Scheduler): (1) Function — admits jobs from disk pool into memory ready queue vs selects one ready process in memory to run on CPU; (2) Execution frequency — infrequent (seconds/minutes) vs very frequent (milliseconds); (3) Control — controls degree of multiprogramming and balances I/O-bound vs CPU-bound mix vs maximizes CPU utilization and throughput."
    },
    {
      "id": "Jun23-Q25",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "qNum": "Q25",
      "part": "B",
      "unit": 4,
      "marks": 4,
      "question": "With a neat diagram, discuss the steps involved in handling a page fault.",
      "outline": "Draw the 6-step Silberschatz page-fault handling diagram: (1) Reference page in page table; (2) Invalid bit triggers trap to OS; (3) OS inspects internal PCB table (invalid address -> terminate; valid but on disk -> continue); (4) Locate a free physical frame (or evict a victim frame); (5) Schedule disk read of the desired page into the allocated frame; (6) Update page table (set valid bit + frame number) and restart the faulted instruction."
    },
    {
      "id": "Jun23-Q26",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "qNum": "Q26",
      "part": "B",
      "unit": 4,
      "marks": 4,
      "question": "What is thrashing? What are the causes of thrashing?",
      "outline": "Thrashing: severe paging condition where processes spend more time paging (swapping pages in and out of disk) than executing instructions, causing CPU utilization to plummet. Causes: degree of multiprogramming is too high so total active working-set demand exceeds physical frames; global page replacement steals frames from active processes; insufficient frames allocated per process. Mitigated using Working-Set model or Page-Fault Frequency (PFF)."
    },
    {
      "id": "Jun23-Q27",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "qNum": "Q27",
      "part": "B",
      "unit": 5,
      "marks": 4,
      "question": "Differentiate between protection and security in file system. How they are implemented?",
      "outline": "Protection: internal mechanism controlling access of programs, processes, and users to system resources (authorizing who can read/write/execute). Security: defending the system against external and internal malicious attacks (confidentiality, integrity, availability). Implementation: Protection via Access Matrix, Access Control Lists (ACLs), Capability Lists, and RWX permission bits; Security via user authentication (passwords, biometrics, MFA), cryptography/encryption, and firewalls/intrusion detection."
    },
    {
      "id": "Jun23-Q28a",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "qNum": "Q28a",
      "part": "C",
      "unit": 1,
      "marks": 12,
      "pairGroup": "Jun23-Q28",
      "question": "Differentiate among the following types of OS by defining their essential properties\n(i) Time sharing (ii) Batch system (iii) Real time (iv) Embedded",
      "outline": "Define and compare across user interaction, scheduling goal, response time, resource constraints, and examples: (i) Time-sharing — interactive multitasking via short CPU time slices for fast user response (Linux, Windows); (ii) Batch — groups similar non-interactive jobs for sequential execution to maximize throughput; (iii) Real-time — deterministic execution governed by strict hard/soft deadlines (VxWorks, RTLinux); (iv) Embedded — specialized, compact OS built into dedicated devices/appliances with tight CPU/memory/power budgets (FreeRTOS, automotive ECUs)."
    },
    {
      "id": "Jun23-Q28b",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "qNum": "Q28b",
      "part": "C",
      "unit": 1,
      "marks": 12,
      "pairGroup": "Jun23-Q28",
      "question": "Discuss the essential features of the following structure of operating systems\n(i) Monolithic system (ii) Micro kernels\n(iii) Virtual machines (iv) Layered systems",
      "outline": "Discuss architecture, pros, cons, and diagram for each (3M each): (i) Monolithic — all OS services run in a single privileged kernel space (fast syscalls, tight coupling, e.g. Unix/Linux); (ii) Microkernel — minimal kernel (IPC, basic scheduling, low-level memory) + user-space servers (high modularity/security, IPC overhead, e.g. Mach/QNX); (iii) Virtual Machines — hypervisor virtualizes hardware to run multiple isolated guest OSes simultaneously; (iv) Layered — hierarchical stack of layers where each uses only lower-layer services (clean debugging, layer-traversal overhead)."
    },
    {
      "id": "Jun23-Q29a",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "qNum": "Q29a",
      "part": "C",
      "unit": 3,
      "marks": 12,
      "pairGroup": "Jun23-Q29",
      "question": "Consider the following processes of CPU burst in milliseconds. All processes arrived at the same time in order P1, P2, P3 and P4\nProcess | Burst time\nP1 | 5\nP2 | 10\nP3 | 2\nP4 | 1\n(i) Draw Gantt chart for SJF and Round Robin (time quantum = 1)\n(ii) Calculate average waiting time\n(iii) Calculate average turnaround time",
      "outline": "All AT = 0, arrival order P1..P4. (1) SJF (Non-preemptive): order P4(1)->P3(2)->P1(5)->P2(10). Gantt: P4[0-1] | P3[1-3] | P1[3-8] | P2[8-18]. CT: P4=1, P3=3, P1=8, P2=18. WT: P4=0, P3=1, P1=3, P2=8 -> SJF Avg WT = 12/4 = 3.0 ms; SJF Avg TAT = 30/4 = 7.5 ms. (2) Round Robin (q=1 ms): Gantt P1[0-1]|P2[1-2]|P3[2-3]|P4[3-4]|P1[4-5]|P2[5-6]|P3[6-7]|P1[7-8]|P2[8-9]|P1[9-10]|P2[10-11]|P1[11-12]|P2[12-18]. CT: P1=12, P2=18, P3=7, P4=4. TAT: P1=12, P2=18, P3=7, P4=4 -> RR Avg TAT = 41/4 = 10.25 ms. WT: P1=7, P2=8, P3=5, P4=3 -> RR Avg WT = 23/4 = 5.75 ms."
    },
    {
      "id": "Jun23-Q29b",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "qNum": "Q29b",
      "part": "C",
      "unit": 3,
      "marks": 12,
      "pairGroup": "Jun23-Q29",
      "question": "Consider the following processes with CPU burst in milliseconds\nProcess | Burst time | Priority\nP1 | 10 | 3\nP2 | 1 | 1\nP3 | 2 | 3\nP4 | 1 | 4\nP5 | 5 | 2\nAssume lower number indicates higher priority. Using priority scheduling (pre-emptive), do the following\n(i) Draw Gantt chart\n(ii) Calculate average waiting time\n(iii) Calculate average turnaround time",
      "outline": "No arrival times given -> all arrive at t=0 in order P1..P5 (with equal AT=0, preemptive priority causes no mid-burst preemption; tie at priority 3 breaks by P1 then P3). Order: P2(p1) -> P5(p2) -> P1(p3) -> P3(p3) -> P4(p4). (i) Gantt: P2[0-1] | P5[1-6] | P1[6-16] | P3[16-18] | P4[18-19]. CT/TAT: P2=1, P5=6, P1=16, P3=18, P4=19. WT: P2=0, P5=1, P1=6, P3=16, P4=18. (ii) Avg WT = (0+1+6+16+18)/5 = 41/5 = 8.2 ms. (iii) Avg TAT = (1+6+16+18+19)/5 = 60/5 = 12.0 ms."
    },
    {
      "id": "Jun23-Q30a",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "qNum": "Q30a",
      "part": "C",
      "unit": 4,
      "marks": 12,
      "pairGroup": "Jun23-Q30",
      "question": "Discuss the following memory allocation technique in detail.\n(i) First fit\n(ii) Best fit\n(iii) Worst fit\n(iv) Next fit",
      "outline": "Explain all four contiguous dynamic partition allocation algorithms (3M each with concrete hole example + pros/cons): (i) First Fit — scans from start and picks first hole >= request; (ii) Best Fit — scans all holes and picks smallest hole >= request; (iii) Worst Fit — scans all holes and picks largest hole; (iv) Next Fit — variant of First Fit that resumes scanning from the location of the last allocation using a roving pointer."
    },
    {
      "id": "Jun23-Q30b",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "qNum": "Q30b",
      "part": "C",
      "unit": 4,
      "marks": 12,
      "pairGroup": "Jun23-Q30",
      "question": "Illustrate the paging technique in intel architecture with neat diagram.",
      "outline": "Explain IA-32 (32-bit x86) two-level paging architecture: logical address -> segmentation unit -> 32-bit linear address split into 10-bit Page Directory Index | 10-bit Page Table Index | 12-bit Page Offset (4 KB pages). CR3 register holds physical base address of the Page Directory; PDE points to a Page Table, PTE gives 20-bit physical page frame base + offset -> 32-bit physical address. Mention TLB, 4 MB large pages (PSE bit), and PAE (36-bit physical addressing) with a neat two-level translation diagram."
    },
    {
      "id": "Jun23-Q31a",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "qNum": "Q31a",
      "part": "C",
      "unit": 4,
      "marks": 12,
      "pairGroup": "Jun23-Q31",
      "question": "Consider the following page reference string.\n1, 2, 3, 4, 5, 3, 4, 1, 6, 7, 8, 7, 8, 9, 7, 8, 9, 5, 4, 5, 4, 2.\nFind the number of page faults for LRU and FIFO page replacement algorithms.",
      "outline": "22 references: [1,2,3,4,5,3,4,1,6,7,8,7,8,9,7,8,9,5,4,5,4,2]. Source paper omits frame count (same reference string as May23-Q31b, which uses 4 and 6 frames). State assumption clearly: Assuming 4 frames -> LRU = 13 page faults (9 hits), FIFO = 13 page faults (9 hits). (Reference values for other frame counts: 3 frames -> LRU 13, FIFO 13; 5 frames -> LRU 12, FIFO 12; 6 frames -> LRU 12, FIFO 10.)",
      "note": "Printed question omits the number of physical memory frames; same 22-reference string as May23-Q31b."
    },
    {
      "id": "Jun23-Q31b",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "qNum": "Q31b",
      "part": "C",
      "unit": 4,
      "marks": 12,
      "pairGroup": "Jun23-Q31",
      "question": "Discuss the following page replacement algorithm in detail\n(i) Optimal page replacement\n(ii) Most frequently used page replacement",
      "outline": "(i) Optimal Page Replacement (6M): Replaces the page that will not be used for the longest time in the future; achieves the theoretical minimum page-fault rate and is immune to Belady's anomaly, but cannot be implemented in general-purpose OSes without future knowledge (used as benchmark). (ii) Most Frequently Used (MFU, 6M): Replaces the page with the highest access frequency count, based on the assumption that a page with the smallest count was just brought in and has yet to be used; opposite of LFU, requires per-page frequency counters and is expensive/rarely optimal. Include worked traces for both."
    },
    {
      "id": "Jun23-Q32a",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "qNum": "Q32a",
      "part": "C",
      "unit": 4,
      "marks": 12,
      "pairGroup": "Jun23-Q32",
      "question": "Suppose, a disk has 400 cylinders numbered 0 to 399. The driver is currently services a request at cylinder 143 and previous request was to cylinder125. The queue of pending request in FIFO order is 86, 147, 312, 91, 177, 48, 309, 222, 175, 130.\nFind the total cylinder movement for the following scheduling algorithms.\n(i) SSTS\n(ii) SCAN\n(iii) C-SCAN",
      "outline": "Track range 0..399, head=143, prev=125 -> moving UP (toward 399). Queue: [86, 147, 312, 91, 177, 48, 309, 222, 175, 130]. (i) SSTF (printed 'SSTS'): 143 -> 147(4) -> 130(17) -> 91(39) -> 86(5) -> 48(38) -> 175(127) -> 177(2) -> 222(45) -> 309(87) -> 312(3). Total = 367 cylinders (Avg = 36.7). (ii) SCAN (toward 399, then down to 48): 143 -> 147 -> 175 -> 177 -> 222 -> 309 -> 312 -> 399 (256) -> 130 -> 91 -> 86 -> 48 (351). Total = 256 + 351 = 607 cylinders (Avg = 60.7). (iii) C-SCAN (toward 399, wrap to 0, then up to 130): 143 -> ... -> 399 (256) -> 0 (399) -> 48 -> 86 -> 91 -> 130 (130). Total counting 399->0 return movement (standard Silberschatz/SimEngines convention) = 256 + 399 + 130 = 785 cylinders (Avg = 78.5); excluding return flyback jump = 256 + 130 = 386 cylinders.",
      "note": "Source prints '(i) SSTS' instead of 'SSTF', plus 'currently services', 'cylinder125', and 'pending request'."
    },
    {
      "id": "Jun23-Q32b",
      "paper": "Jun 2023",
      "paperCode": "18CSC205J",
      "qNum": "Q32b",
      "part": "C",
      "unit": 5,
      "marks": 12,
      "pairGroup": "Jun23-Q32",
      "question": "Discuss in detail about the following\n(i) Free space management\n(ii) Swap space management",
      "outline": "(i) Free-Space Management (6M): Explain Bit vector / Bit map (1 bit per block, first-free block formula), Linked list (chaining free blocks), Grouping (storing addresses of $n$ free blocks in first free block), Counting (start address + contiguous free block count), and Space maps. (ii) Swap-Space Management (6M): Purpose of swap space as disk backing store for virtual memory; swap-space location (dedicated raw disk partition vs swap file inside filesystem) with speed vs flexibility trade-offs; swap-map reference counters and Linux/Solaris swap structures."
    },
    {
      "id": "Nov24-Q21a",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "qNum": "Q21a",
      "part": "B",
      "unit": 1,
      "marks": 8,
      "pairGroup": "Nov24-Q21",
      "question": "Consider a computing cluster consisting of two nodes running a database. Describe two ways in which the cluster software can manage access to the data on the disk. Discuss the benefits and disadvantages of each.",
      "outline": "1. Asymmetric Clustering: One node is in hot-standby mode monitoring the active node running the database. Benefits: simple setup, fast automatic failover without shared-write conflicts. Disadvantages: standby node's compute capacity sits idle under normal load.\n2. Symmetric Clustering: Both nodes actively run database applications and monitor each other while sharing disk access via a Distributed Lock Manager (DLM) / cluster file system. Benefits: full hardware utilization, higher throughput and scalability. Disadvantages: complex DLM synchronization, locking overhead, risk of split-brain corruption without quorum/fencing."
    },
    {
      "id": "Nov24-Q21b",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "qNum": "Q21b",
      "part": "B",
      "unit": 1,
      "marks": 8,
      "pairGroup": "Nov24-Q21",
      "question": "i) Classify the following applications as batch-oriented or interactive. Justify your answer.\na. Word processing\nb. Generating monthly bank statements\nc.Credit card companies' bill generation\nii) Differentiate between system call and Library function.",
      "outline": "i) Classifications:\n- a. Word processing: Interactive (requires continuous real-time user input and immediate visual feedback).\n- b. Generating monthly bank statements: Batch-oriented (non-interactive bulk processing of logged transactions on a monthly schedule).\n- c. Credit card companies' bill generation: Batch-oriented (high-volume periodic offline computation across customer accounts).\nii) System Call vs Library Function:\n- System call transitions CPU from user mode to kernel mode via software interrupt/trap, runs privileged OS code, higher context/mode-switch overhead (e.g., read(), write(), fork()).\n- Library function runs in user space (e.g., printf(), strlen()), linked from user libraries (libc), may wrap zero or more system calls with buffering, faster when no kernel transition is needed."
    },
    {
      "id": "Nov24-Q22a",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "qNum": "Q22a",
      "part": "B",
      "unit": 2,
      "marks": 8,
      "pairGroup": "Nov24-Q22",
      "question": "Let us consider a scenario in which a process P1 tries changing data in a particular memory location. At the same time another process P2 tries reading data from the same memory location.\ni) Mention the rules to be following for preserving data consistency?\nii) Explain the solutions for preserving data consistency?\n\n*(Source print typo: 'to be following' for 'to be followed'.)*",
      "outline": "i) Three Critical-Section Requirements for Data Consistency:\n1. Mutual Exclusion: If P1 is executing in its critical section, P2 cannot enter its critical section on the same shared memory.\n2. Progress: Selection of the next process to enter the critical section cannot be postponed indefinitely by processes in remainder sections.\n3. Bounded Waiting: A bound exists on how many times other processes may enter before a waiting request is granted (prevents starvation).\nii) Synchronization Solutions:\n- Software: Peterson's solution (flag[2] and turn).\n- Hardware: Atomic instructions (TestAndSet / CompareAndSwap), disabling interrupts (uniprocessor only).\n- OS Primitives: Mutex locks, Semaphores (wait/signal), Monitors, Readers-Writers lock."
    },
    {
      "id": "Nov24-Q22b",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "qNum": "Q22b",
      "part": "B",
      "unit": 2,
      "marks": 8,
      "pairGroup": "Nov24-Q22",
      "question": "Design and describe the activity of the process manager that handles the removal of the running process from the CPU and the selects another process based on any strategy with respect to processes scheduling.\n\n*(Source print typo: 'and the selects'.)*",
      "outline": "Describes Context Switching, Short-Term Scheduler, and Dispatcher:\n1. Interrupt/Trap/Preemption triggers kernel entry.\n2. Save state of outgoing process into its PCB (Program Counter, CPU registers, stack pointer, process state changed from Running to Ready or Waiting).\n3. Move outgoing PCB to Ready queue (if preempted/quantum expired) or I/O Wait queue.\n4. Short-term (CPU) scheduler selects next process from Ready queue according to scheduling policy (FCFS/SJF/Priority/RR).\n5. Dispatcher loads new process's PCB state (registers, memory map/TLB flush, PC), switches CPU to user mode, and jumps to the saved PC. Mention dispatch latency."
    },
    {
      "id": "Nov24-Q23a",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "qNum": "Q23a",
      "part": "B",
      "unit": 3,
      "marks": 8,
      "pairGroup": "Nov24-Q23",
      "question": "Consider the following jobs A, B, C, D and E. They arrived at different times as follows 1, 3, 4, 6, and 8. They have estimated running times of 7,6,12,14 and 5 minutes respectively. They have their priorities as 2,1,4,5 and 3 respectively, with 1 being the highest priority. For each of the following scheduling algorithm determine the turnaround time and waiting time of each process. Ignore the time required for context switching overhead. Mention which algorithm results in minimal average turn around time.\n1. Round Robin\n2. Priority scheduling\n\n| Job | Arrival Time (AT) | Burst Time (BT) | Priority (1 = highest) |\n|---|---:|---:|---:|\n| A | 1 | 7 | 2 |\n| B | 3 | 6 | 1 |\n| C | 4 | 12 | 4 |\n| D | 6 | 14 | 5 |\n| E | 8 | 5 | 3 |\n\n*(Note: RR time quantum q and Priority preemption mode are omitted in the source paper.)*",
      "outline": "Note assumptions (paper omits RR quantum and Priority preemption mode):\n1. Priority Scheduling (Non-Preemptive default):\n- Gantt: [1-8: A, 8-14: B, 14-19: E, 19-31: C, 31-45: D]\n- CT: A=8, B=14, E=19, C=31, D=45\n- TAT (CT - AT): A=7, B=11, C=27, D=39, E=11 -> Avg TAT = 95/5 = 19.0 min\n- WT (TAT - BT): A=0, B=5, C=15, D=25, E=6 -> Avg WT = 51/5 = 10.2 min\n(If Preemptive Priority: [1-3: A, 3-9: B, 9-14: A, 14-19: E, 19-31: C, 31-45: D]; Avg TAT = 96/5 = 19.2 min, Avg WT = 52/5 = 10.4 min.)\n2. Round Robin (illustrative quanta):\n- For q = 2: CT A=24, B=21, C=41, D=45, E=31 -> Avg TAT = 28.0 min, Avg WT = 19.2 min.\n- For q = 3: CT A=26, B=19, C=40, D=45, E=31 -> Avg TAT = 27.8 min, Avg WT = 19.0 min.\n- For q = 4: CT A=16, B=26, C=39, D=45, E=35 -> Avg TAT = 27.8 min, Avg WT = 19.0 min.\nConclusion: Priority scheduling gives the minimal average turnaround time (19.0 min non-preemptive / 19.2 min preemptive vs ~27.8-28.0 min for RR)."
    },
    {
      "id": "Nov24-Q23b",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "qNum": "Q23b",
      "part": "B",
      "unit": 3,
      "marks": 8,
      "pairGroup": "Nov24-Q23",
      "question": "A single processor system has three resource types A, B and C, which are shared by three processes. There are 5 units of each resource type. Consider the following scenario, where the column alloc denotes the number of units of each resource type allocated to each process, and the column request denotes the number of units of each resource type requested by a process in order to complete execution. Which of these processes will finish last?\n\n| Process | alloc (A B C) | request (A B C) |\n|---|---|---|\n| P0 | 1 2 1 | 1 0 3 |\n| P1 | 2 0 1 | 0 1 2 |\n| P2 | 2 2 1 | 1 2 0 |",
      "outline": "1. Total resources = (5, 5, 5). Sum of alloc = (1+2+2, 2+0+2, 1+1+1) = (5, 4, 3).\n2. Available = Total - Sum(alloc) = (5, 5, 5) - (5, 4, 3) = (0, 1, 2).\n3. Step 1: Check request <= Work=(0,1,2): P0(1,0,3) No, P1(0,1,2) Yes, P2(1,2,0) No. P1 finishes 1st -> Work = (0,1,2) + (2,0,1) = (2, 1, 3).\n4. Step 2: Check remaining with Work=(2,1,3): P0(1,0,3) <= (2,1,3) Yes; P2(1,2,0) No (needs B=2 > 1). P0 finishes 2nd -> Work = (2,1,3) + (1,2,1) = (3, 3, 4).\n5. Step 3: P2(1,2,0) <= (3,3,4) Yes -> P2 finishes 3rd.\nAnswer: Finish order is P1 -> P0 -> P2, so P2 finishes last."
    },
    {
      "id": "Nov24-Q24a",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "qNum": "Q24a",
      "part": "B",
      "unit": 4,
      "marks": 8,
      "pairGroup": "Nov24-Q24",
      "question": "The memory can be allocated to processes using three different dynamic memory allocation algorithms. They are first fit, best fit and worst fit algorithms. A scenario arises where the six different processes with different sizes should be allocated with available memory holes by the memory allocator. The available memory holes are 720, 112, 345, 412, 505, 245 and 600 sequentially(in KBs). The sizes of the processes are 330, 98, 350, 500, 580 and 680 in KBs respectively. The memory allocator thought of using Best fit or worst fit algorithm. Help the memory allocator to decide the suitable memory allocation algorithm for this scenario. Justify your choice with evident proof to the memory allocator in terms of resultant fragmentation of the above said algorithm.",
      "outline": "Holes: [720, 112, 345, 412, 505, 245, 600] KB (Total = 2939 KB). Processes: P1=330, P2=98, P3=350, P4=500, P5=580, P6=680 KB (Total = 2538 KB).\n1. Best Fit (picks smallest hole >= request):\n- P1(330) -> 345 (left 15)\n- P2(98) -> 112 (left 14)\n- P3(350) -> 412 (left 62)\n- P4(500) -> 505 (left 5)\n- P5(580) -> 600 (left 20)\n- P6(680) -> 720 (left 40)\nAll 6 processes allocated! Remaining holes: [40, 14, 15, 62, 5, 245, 20] = 401 KB total free (156 KB across split holes + untouched 245 KB hole).\n2. Worst Fit (picks largest available hole; variable-partition splitting):\n- P1(330) -> 720 (left 390)\n- P2(98) -> 600 (left 502)\n- P3(350) -> 505 (left 155)\n- P4(500) -> 502 (left 2)\n- P5(580) -> UNALLOCATED (largest hole left is 412 KB)\n- P6(680) -> UNALLOCATED\n(Under non-splitting fixed holes, P4, P5, P6 all fail.) Total free = 1661 KB yet P5 and P6 cannot fit (external fragmentation).\nConclusion: Best Fit is suitable because it allocates all 6 processes with minimal wasted fragments."
    },
    {
      "id": "Nov24-Q24b",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "qNum": "Q24b",
      "part": "B",
      "unit": 4,
      "marks": 8,
      "pairGroup": "Nov24-Q24",
      "question": "Consider the following page reference string. 1,2,3,4,5,3,4,1,6,7,8,9,7,8,9,5,4,5,4,2. Find the number of page faults for LRU and FIFO page replacement algorithm if number of frames = 4. Explain it and also Calculate the hit and miss ratio.",
      "outline": "Reference string (20 refs): 1, 2, 3, 4, 5, 3, 4, 1, 6, 7, 8, 9, 7, 8, 9, 5, 4, 5, 4, 2; frames = 4.\n1. FIFO:\n- Faults (13): 1, 2, 3, 4, 5(repl 1), 1(repl 2), 6(repl 3), 7(repl 4), 8(repl 5), 9(repl 1), 5(repl 6), 4(repl 7), 2(repl 8).\n- Hits (7): at 3, 4, 7, 8, 9, 5, 4.\n- Hit ratio = 7/20 = 0.35 (35%), Miss ratio = 13/20 = 0.65 (65%).\n2. LRU:\n- Faults (13): 1, 2, 3, 4, 5(repl 1), 1(repl 2), 6(repl 5), 7(repl 3), 8(repl 4), 9(repl 1), 5(repl 6), 4(repl 7), 2(repl 8).\n- Hits (7): at 3, 4, 7, 8, 9, 5, 4.\n- Hit ratio = 7/20 = 0.35 (35%), Miss ratio = 13/20 = 0.65 (65%)."
    },
    {
      "id": "Nov24-Q25a",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "qNum": "Q25a",
      "part": "B",
      "unit": 5,
      "marks": 8,
      "pairGroup": "Nov24-Q25",
      "question": "Explain the Access Matrix model for access control. What are its components, and how does it enforce security policies in a computer system? Discuss its advantages and limitations.",
      "outline": "1. Components: Rows = Domains (subjects/users), Columns = Objects (files, devices, domains), Cells = Access rights sets (read, write, execute, owner, copy '*', control, switch).\n2. Enforcement: Reference monitor validates every domain-object access against the matrix entry; domain switching controlled via switch rights.\n3. Implementations: Global Table, Access Control Lists (ACLs, by column), Capability Lists (C-lists, by row), Lock-Key mechanism.\n4. Advantages: Clean separation of policy and mechanism, fine-grained access specification. Limitations: Sparse/huge matrix storage, capability revocation complexity, administrative overhead."
    },
    {
      "id": "Nov24-Q25b",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "qNum": "Q25b",
      "part": "B",
      "unit": 5,
      "marks": 8,
      "pairGroup": "Nov24-Q25",
      "question": "Describe various types of program threats in computer systems. Provide examples of how these threats can be exploited and discuss the potential impact on system security.",
      "outline": "1. Trojan Horse: Malicious code disguised inside benign software (e.g., fake system utility stealing credentials/data).\n2. Trap Door (Backdoor): Secret authentication bypass left by developer/attacker.\n3. Logic Bomb: Dormant payload triggered on a specific date/condition (e.g., wiping files upon employee termination).\n4. Stack & Buffer Overflow: Writing past fixed stack buffer to overwrite return address and execute injected payload.\n5. Viruses: Self-replicating code attaching to host executables/boot sectors/macros.\nImpacts: Unauthorized data exfiltration, privilege escalation, integrity corruption, availability loss."
    },
    {
      "id": "Nov24-Q26",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "qNum": "Q26",
      "part": "C",
      "unit": 4,
      "marks": 15,
      "pairGroup": "Nov24-PartC",
      "question": "Consider the following disk request sequence for a disk with 100 tracks 45, 21, 67, 90, 4, 50, 89, 52, 61, 87, 25. Head pointer starting at 50.\nCalculate the average seek length using SCAN,C-SCAN,LOOK and C-LOOK scheduling with its explanation.",
      "outline": "Inputs: Tracks 0-99 (100 tracks), head = 50, 11 requests: [45, 21, 67, 90, 4, 50, 89, 52, 61, 87, 25]. Initial direction is omitted in the paper.\nA. Assuming initial direction UP (50 -> 99):\n- SCAN: 50->50->52->61->67->87->89->90->99->45->25->21->4 => Total = (99-50)+(99-4) = 144, Avg = 144/11 = 13.09.\n- C-SCAN: 50->50->52->61->67->87->89->90->99->0->4->21->25->45 => Total (incl. 99->0) = 49+99+45 = 193, Avg = 193/11 = 17.55 (excl. flyback: 94, Avg = 8.55).\n- LOOK: 50->50->52->61->67->87->89->90->45->25->21->4 => Total = (90-50)+(90-4) = 126, Avg = 126/11 = 11.45.\n- C-LOOK: 50->50->52->61->67->87->89->90->4->21->25->45 => Total (incl. 90->4) = 40+86+41 = 167, Avg = 167/11 = 15.18.\nB. If initial direction DOWN (50 -> 0):\n- SCAN = 140 (Avg 12.73), C-SCAN = 196 (Avg 17.82), LOOK = 132 (Avg 12.00), C-LOOK = 170 (Avg 15.45)."
    },
    {
      "id": "Nov24-Q27",
      "paper": "Nov 2024",
      "paperCode": "21CSC202J",
      "qNum": "Q27",
      "part": "C",
      "unit": 3,
      "marks": 15,
      "pairGroup": "Nov24-PartC",
      "question": "Consider the following snapshot of a system:\n\n| Thread | Allocation (A B C D) | Max (A B C D) | Available (A B C D) |\n|---|---|---|---|\n| T0 | 0 0 1 2 | 0 0 1 2 | 1 5 2 0 |\n| T1 | 1 0 0 0 | 1 7 5 0 | |\n| T2 | 1 3 5 4 | 2 3 5 6 | |\n| T3 | 0 6 3 2 | 0 6 5 2 | |\n| T4 | 0 0 1 4 | 0 6 5 6 | |\n\nAnswer the following questions using the banker's algorithm:\na. What is the content of the matrix Need and explai it.\nb. Is the system in a safe state , Justify.\nc. If a request from thread T1 arrives for (0,4,2,0), can the request be granted immediately? Give reason.\n\n*(Notes: Source paper prints typo 'explai it' and misprints CO=4 in margin for this Unit 3 Banker's Algorithm question.)*",
      "outline": "a. Need = Max - Allocation:\n- T0: (0, 0, 0, 0)\n- T1: (0, 7, 5, 0)\n- T2: (1, 0, 0, 2)\n- T3: (0, 0, 2, 0)\n- T4: (0, 6, 4, 2)\nb. Safe State Check (Work = [1, 5, 2, 0]):\n- T0 finishes (Need 0,0,0,0 <= Work) -> Work = [1, 5, 3, 2]\n- T2 finishes (Need 1,0,0,2 <= Work) -> Work = [2, 8, 8, 6]\n- T3 finishes (Need 0,0,2,0 <= Work) -> Work = [2, 14, 11, 8]\n- T4 finishes (Need 0,6,4,2 <= Work) -> Work = [2, 14, 12, 12]\n- T1 finishes (Need 0,7,5,0 <= Work) -> Work = [3, 14, 12, 12]\nYes, system is in a SAFE state. Safe sequence: <T0, T2, T3, T4, T1> (or <T0, T3, T2, T4, T1>).\nc. Request T1 = (0, 4, 2, 0):\n- Request <= Need[T1] (0,4,2,0 <= 0,7,5,0) and Request <= Available (0,4,2,0 <= 1,5,2,0).\n- Pretend state: Available' = [1, 1, 0, 0], Alloc'[T1] = [1, 4, 2, 0], Need'[T1] = [0, 3, 3, 0].\n- Safety check from Work = [1, 1, 0, 0]: T0 -> [1, 1, 1, 2], T2 -> [2, 4, 6, 6], T3 -> [2, 10, 9, 8], T4 -> [2, 10, 10, 12], T1 -> [3, 14, 12, 12].\nYes, safe sequence <T0, T2, T3, T4, T1> still exists, so the request can be granted immediately.",
      "isOptionalBackup": true
    },
    {
      "id": "May25-Q21a",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q21a",
      "part": "B",
      "unit": 1,
      "marks": 8,
      "pairGroup": "May25-Q21",
      "question": "Describe in detail the various services provided by an operating system, explaining how each service contributes to the overall functionality and performance of the system.",
      "outline": "1. User-facing Services: User Interface (CLI/GUI/Batch), Program Execution (load, run, terminate), I/O Operations (buffered device access), File-System Manipulation (create/delete/permissions), Communications (shared memory & message passing), Error Detection & Correction.\n2. System-efficiency Services: Resource Allocation (CPU cycles, memory, file/I/O scheduling), Logging/Accounting (usage tracking & tuning), Protection and Security (access control & authentication)."
    },
    {
      "id": "May25-Q21b",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q21b",
      "part": "B",
      "unit": 1,
      "marks": 8,
      "pairGroup": "May25-Q21",
      "question": "Write a note on Monolithic, Layered and microkernel OS structure and discuss pros and cons for the same.",
      "outline": "1. Monolithic Structure: All OS services run in a single kernel address space (e.g., traditional UNIX/Linux). Pros: fast direct function calls, high performance. Cons: tightly coupled, difficult to debug/maintain, single bug crashes kernel.\n2. Layered Structure: OS divided into strict hierarchy of layers 0..N, each using only lower layers. Pros: modularity, easier verification and debugging. Cons: difficult strict layering (e.g., backing store vs VM), call traversal overhead across layers.\n3. Microkernel Structure: Minimal kernel (IPC, basic scheduling, low-level memory) with OS services in user space (e.g., Mach, QNX). Pros: high reliability, fault isolation, extensibility/portability. Cons: message-passing IPC overhead between user servers."
    },
    {
      "id": "May25-Q22a",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q22a",
      "part": "B",
      "unit": 2,
      "marks": 8,
      "pairGroup": "May25-Q22",
      "question": "Explain the Process Control Block (PCB) and its significance in process management. What are the key attributes stored in a PCB?",
      "outline": "Significance: PCB is the kernel data structure representing an active process; it enables multiprogramming, scheduling, and lossless context switching.\nKey Attributes: (1) Process State (new, ready, running, waiting, terminated), (2) Program Counter, (3) CPU Registers, (4) CPU Scheduling info (priority, queue pointers), (5) Memory-Management info (base/limit, page/segment tables), (6) Accounting info (CPU/real time used, PID), (7) I/O Status info (allocated devices, open file table)."
    },
    {
      "id": "May25-Q22b",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q22b",
      "part": "B",
      "unit": 2,
      "marks": 8,
      "pairGroup": "May25-Q22",
      "question": "What is the Critical-Section Problem? Explain Peterson's Solution and how it ensures mutual exclusion in process synchronization.",
      "outline": "1. Critical-Section Problem: Designing a protocol for processes sharing data so entry/exit around critical sections satisfies Mutual Exclusion, Progress, and Bounded Waiting.\n2. Peterson's Solution (2 processes P0, P1): Shared variables `int turn;` and `boolean flag[2] = {false, false};`. Process Pi executes: `flag[i] = true; turn = j; while (flag[j] && turn == j); /* CS */ flag[i] = false;`.\n3. Proof: Mutual exclusion holds because both cannot pass while simultaneously (`turn` cannot equal both 0 and 1); Progress and Bounded Waiting hold because a waiting process waits at most one turn of the other."
    },
    {
      "id": "May25-Q23a",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q23a",
      "part": "B",
      "unit": 3,
      "marks": 8,
      "pairGroup": "May25-Q23",
      "question": "Discuss the concept of real-time CPU scheduling. How do real-time scheduling algorithms differ from traditional scheduling algorithms, and what challenges are involved in real-time scheduling?.\n\n*(Source print typo: trailing '?.'.)*",
      "outline": "1. Real-Time CPU Scheduling: Soft real-time (priority without absolute guarantees) vs Hard real-time (tasks must meet strict deadlines).\n2. Differences from Traditional Scheduling: Prioritizes deterministic predictability and deadline satisfaction over average throughput/fairness; uses preemptive priority kernels.\n3. Algorithms: Rate-Monotonic Scheduling (RMS, static priority by inverse period) and Earliest-Deadline-First (EDF, dynamic priority by nearest deadline).\n4. Challenges: Interrupt latency, dispatch latency (conflict + dispatch phases), priority inversion (mitigated by priority inheritance)."
    },
    {
      "id": "May25-Q23b",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q23b",
      "part": "B",
      "unit": 3,
      "marks": 8,
      "pairGroup": "May25-Q23",
      "question": "What are the necessary conditions for a deadlock to occur? Explain different methods for handling deadlocks, including prevention, avoidance, and detection.",
      "outline": "1. Four Coffman Necessary Conditions: Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait.\n2. Handling Methods:\n- Prevention: Disallow at least one Coffman condition (e.g., spooling, all-at-once allocation, resource preemption, total resource ordering).\n- Avoidance: Dynamically check safe state via RAG (single-instance) or Banker's Algorithm (multi-instance).\n- Detection & Recovery: Run cycle/matrix detection periodically and recover via process termination or resource preemption.\n- Ignorance (Ostrich algorithm)."
    },
    {
      "id": "May25-Q24a",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q24a",
      "part": "B",
      "unit": 4,
      "marks": 8,
      "pairGroup": "May25-Q24",
      "question": "Explain the concept of paging and segmentation in memory management. What are their advantages and disadvantages?",
      "outline": "1. Paging: Fixed-size physical frames and logical pages; MMU translates (p, d) -> (f, d) via Page Table/TLB. Pros: eliminates external fragmentation, simple physical allocation, easy sharing. Cons: internal fragmentation on last page, page table memory/lookup overhead.\n2. Segmentation: Variable-size logical segments (code, stack, data) mapped via Segment Table (base, limit). Pros: matches programmer's logical view, per-segment protection/sharing, no internal fragmentation. Cons: suffers from external fragmentation and compaction overhead."
    },
    {
      "id": "May25-Q24b",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q24b",
      "part": "B",
      "unit": 4,
      "marks": 8,
      "pairGroup": "May25-Q24",
      "question": "Describe different disk scheduling algorithms used in operating systems.",
      "outline": "1. FCFS: Services requests in arrival order; fair, simple, high seek time.\n2. SSTF: Picks closest track to current head; low seek time, risks starvation.\n3. SCAN (Elevator): Moves head end-to-end servicing requests in path and reversing at boundaries.\n4. C-SCAN: Sweeps one direction to end, jumps back to 0 without servicing on return; uniform wait time.\n5. LOOK & C-LOOK: Variants of SCAN/C-SCAN that reverse/wrap at the last pending request rather than physical disk boundaries."
    },
    {
      "id": "May25-Q25a",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q25a",
      "part": "B",
      "unit": 5,
      "marks": 8,
      "pairGroup": "May25-Q25",
      "question": "Explain the goals and principles of protection in an operating system. How does protection help in ensuring system security and efficient resource utilization?",
      "outline": "1. Goals: Prevent unauthorized/accidental misuse of resources, isolate faults between processes, and allow controlled sharing.\n2. Principles: Principle of Least Privilege (minimal rights needed), Separation of Privilege, Fail-Safe Defaults, Complete Mediation.\n3. Role: Protection provides the internal OS enforcement mechanisms (domains, access matrices, ACLs/capabilities) upon which security policies rely, allowing multiple users/processes to safely multiplex hardware."
    },
    {
      "id": "May25-Q25b",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q25b",
      "part": "B",
      "unit": 5,
      "marks": 8,
      "pairGroup": "May25-Q25",
      "question": "Explain with example Threats to Protection and Security.",
      "outline": "1. Program Threats: Trojan Horse (hidden malicious routine in useful app), Trap Door (secret login bypass), Logic Bomb (conditional destructive trigger), Stack/Buffer Overflow (smashing return address), Viruses (file/boot/macro self-replication).\n2. System & Network Threats: Worms (network self-spreading, e.g., Morris worm), Port Scanning, Denial of Service (DoS/DDoS flooding availability), Man-in-the-Middle / Sniffing.\n3. Countermeasures: Authentication, firewalling, antivirus signatures, patching, encryption."
    },
    {
      "id": "May25-Q26",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q26",
      "part": "C",
      "unit": 3,
      "marks": 15,
      "pairGroup": "May25-PartC",
      "question": "Consider four processes with the length of CPU burst time, Arrival time and Priority (small value means high priority)\n\n| PROCESS | BURST TIME | ARRIVAL TIME | PRIORITY TIME |\n|---|---:|---:|---:|\n| P1 | 40 | 0 | 2 |\n| P2 | 55 | 15 | 4 |\n| P3 | 35 | 15 | 1 |\n| P4 | 10 | 35 | 3 |\n\n(i) Create Gantt charts illustrating the execution of these processes using FCFS, non preemptive SJF, priority scheduling and Round Robin scheduling (quantum = 5 ms) algorithms for this set of processes.\n(ii) Calculate turnaround time for process P3 under each of the above algorithms.\n(iii) Calculate average waiting time for each algorithm and find out which algorithm would give the minimum average waiting time.\n\n*(Notes: Source table header prints 'PRIORITY TIME' for Priority; Priority preemption mode is omitted.)*",
      "outline": "1. FCFS:\n- Gantt: [0-40: P1, 40-95: P2, 95-130: P3, 130-140: P4]\n- TAT(P3) = 130 - 15 = 115 ms\n- WT: P1=0, P2=25, P3=80, P4=95 -> Avg WT = 200/4 = 50.0 ms (Avg TAT = 85.0 ms).\n2. Non-Preemptive SJF:\n- Gantt: [0-40: P1, 40-50: P4, 50-85: P3, 85-140: P2]\n- TAT(P3) = 85 - 15 = 70 ms\n- WT: P1=0, P4=5, P3=35, P2=70 -> Avg WT = 110/4 = 27.5 ms (Avg TAT = 62.5 ms).\n3. Priority Scheduling (Non-Preemptive default):\n- Gantt: [0-40: P1, 40-75: P3, 75-85: P4, 85-140: P2]\n- TAT(P3) = 75 - 15 = 60 ms\n- WT: P1=0, P3=25, P4=40, P2=70 -> Avg WT = 135/4 = 33.75 ms.\n(If Preemptive Priority: [0-15: P1, 15-50: P3, 50-75: P1, 75-85: P4, 85-140: P2] -> TAT(P3) = 35 ms, Avg WT = 145/4 = 36.25 ms.)\n4. Round Robin (quantum = 5 ms, new arrivals queued before preempted process):\n- Gantt: P1(0-15), P2(15-20), P3(20-25), P1(25-30), P2(30-35), P3(35-40), P1(40-45), P4(45-50), P2(50-55), P3(55-60), P1(60-65), P4(65-70), P2(70-75), P3(75-80), P1(80-85), P2(85-90), P3(90-95), P1(95-100), P2(100-105), P3(105-110), P2(110-115), P3(115-120), P2(120-140).\n- CT: P4=70, P1=100, P3=120, P2=140; TAT(P3) = 120 - 15 = 105 ms.\n- WT: P1=60, P2=70, P3=70, P4=25 -> Avg WT = 225/4 = 56.25 ms (Avg TAT = 91.25 ms).\nConclusion: Non-preemptive SJF yields the minimum average waiting time (27.5 ms)."
    },
    {
      "id": "May25-Q27",
      "paper": "May 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q27",
      "part": "C",
      "unit": 4,
      "marks": 15,
      "pairGroup": "May25-PartC",
      "question": "A disk has 200 cylinders, numbered from 0 to 199. The disk head is currently at cylinder 100. The following requests are in the queue:\n- Request 1: Cylinder 50\n- Request 2: Cylinder 120\n- Request 3: Cylinder 30\n- Request 4: Cylinder 180\n- Request 5: Cylinder 70\nUsing each of the following disk scheduling algorithms, determine the order in which the requests are serviced and the total distance traveled by the disk head:\n1. First-Come-First-Served (FCFS)\n2. Shortest-Seek-Time-First (SSTF)\n3. SCAN (Elevator Algorithm)\n4. C-SCAN (Circular SCAN)\n5. LOOK (Circular LOOK)\n6. C-LOOK (Circular LOOK).\n\n*(Notes: Item 5 prints 'LOOK (Circular LOOK)' typo; initial head direction is omitted.)*",
      "outline": "Inputs: Cylinders 0-199, head = 100, queue = [50, 120, 30, 180, 70].\n1. FCFS: 100->50->120->30->180->70 -> 50+70+90+150+110 = 470 cylinders.\n2. SSTF: 100->120->70->50->30->180 -> 20+50+20+20+150 = 260 cylinders.\nA. Assuming initial direction UP (toward 199):\n- 3. SCAN: 100->120->180->199->70->50->30 -> (199-100)+(199-30) = 268 cylinders.\n- 4. C-SCAN: 100->120->180->199->0->30->50->70 -> 99+199+70 = 368 cylinders (169 excl. 199->0).\n- 5. LOOK: 100->120->180->70->50->30 -> (180-100)+(180-30) = 230 cylinders.\n- 6. C-LOOK: 100->120->180->30->50->70 -> 80+150+40 = 270 cylinders.\nB. If initial direction DOWN (toward 0):\n- SCAN = 280, C-SCAN = 378, LOOK = 220, C-LOOK = 280 cylinders."
    },
    {
      "id": "Jul25-Q21a",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q21a",
      "part": "B",
      "unit": 1,
      "marks": 8,
      "pairGroup": "Jul25-Q21",
      "question": "Consider that you are a software developer working on an operating system project. You need to interact with the kernel to perform various tasks like reading from files, writing to files, creating processes, and managing memory. These interactions are done using system calls. You need to explain to a new team member what system calls are and describe the different types available in detail.",
      "outline": "1. Definition: System calls are the programmatic interface to kernel services, transitioning execution from user mode to kernel mode via a trap/software interrupt (often wrapped by C/POSIX API).\n2. Five/Six Categories with Examples:\n- Process Control: fork(), exec(), wait(), exit(), abort().\n- File Management: open(), read(), write(), close(), lseek().\n- Device Management: ioctl(), read(), write(), request/release device.\n- Information Maintenance: getpid(), alarm(), time(), sleep().\n- Communications: pipe(), shmget(), mmap(), send()/recv().\n- Protection: chmod(), umask(), chown()."
    },
    {
      "id": "Jul25-Q21b",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q21b",
      "part": "B",
      "unit": 1,
      "marks": 8,
      "pairGroup": "Jul25-Q21",
      "question": "How could a system be designed to allow a choice of operating systems from which to boot? What would the bootstrap program need to do?",
      "outline": "1. Multi-Boot Design: Partition the disk (MBR/GPT) with separate partitions/volumes for each OS kernel and system files, plus an EFI System Partition (ESP) or boot sector hosting a multi-stage boot manager (e.g., GRUB, Windows Boot Manager).\n2. Bootstrap Responsibilities: Run POST hardware diagnostics, initialize CPU/memory/controllers, locate and load the boot manager from firmware/ESP/MBR, display OS selection menu (with timeout/default), load the chosen OS kernel image and initrd/ramdisk into RAM, pass boot parameters, and transfer CPU control to the kernel entry point."
    },
    {
      "id": "Jul25-Q22a",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q22a",
      "part": "B",
      "unit": 2,
      "marks": 8,
      "pairGroup": "Jul25-Q22",
      "question": "Elaborate the actions taken by the kernel to context-switch between processes. Sketch the steps in CPU Switching From Process to Process.",
      "outline": "1. Trigger: Timer/I/O interrupt or system call suspends Process P0 and enters kernel mode.\n2. Save Context: Kernel saves P0's PC, CPU registers, status flags, and stack pointer into PCB0 and updates P0's state (Ready/Waiting).\n3. Select & Restore: Scheduler picks P1; kernel loads P1's state from PCB1 (registers, memory map/CR3, stack pointer, PC), sets P1 state to Running.\n4. Resume: Switch back to user mode and jump to P1's saved PC.\n5. Diagram Sketch: P0 executing -> Interrupt/syscall -> Save state into PCB0 -> Idle overhead -> Reload state from PCB1 -> P1 executing."
    },
    {
      "id": "Jul25-Q22b",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q22b",
      "part": "B",
      "unit": 2,
      "marks": 8,
      "pairGroup": "Jul25-Q22",
      "question": "Paraphrase the role of the kernel in an operating system and how it interacts with hardware and software.",
      "outline": "1. Kernel Role: Core permanently resident component of the OS running in privileged kernel mode, acting as resource manager and abstraction layer.\n2. Hardware Interaction: Manages CPU scheduling/interrupts, MMU/virtual memory page tables, and device drivers/controllers via privileged instructions and DMA.\n3. Software Interaction: Exposes system call interface to user-space applications and libraries, enforces memory isolation/protection boundaries, and provides IPC, file systems, and synchronization primitives."
    },
    {
      "id": "Jul25-Q23a",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q23a",
      "part": "B",
      "unit": 3,
      "marks": 8,
      "pairGroup": "Jul25-Q23",
      "question": "Explain the concept of CPU scheduling and describe the criteria used to evaluate different CPU scheduling algorithms.",
      "outline": "1. Concept: Short-term scheduler selects a ready process to allocate the CPU to, maximizing utilization in multiprogramming systems (non-preemptive vs preemptive).\n2. Evaluation Criteria:\n- CPU Utilization (maximize, keep CPU busy 40-90%).\n- Throughput (maximize processes completed per unit time).\n- Turnaround Time = CT - AT (minimize total time from submission to completion).\n- Waiting Time = TAT - BT (minimize time spent waiting in ready queue).\n- Response Time (minimize time from submission to first response, critical for interactive systems)."
    },
    {
      "id": "Jul25-Q23b",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q23b",
      "part": "B",
      "unit": 3,
      "marks": 8,
      "pairGroup": "Jul25-Q23",
      "question": "Explain the necessary conditions for deadlock to occur and discuss the methods for deadlock prevention.",
      "outline": "1. Four Coffman Necessary Conditions: Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait.\n2. Deadlock Prevention (break at least one condition):\n- Break Mutual Exclusion: Make resources sharable (e.g., read-only files, spooling) — impossible for intrinsically non-sharable hardware.\n- Break Hold and Wait: Require requesting all resources up front or releasing held ones before requesting more (low utilization, starvation).\n- Break No Preemption: Allow OS to preempt resources held by waiting processes.\n- Break Circular Wait: Impose a strict total ordering on resource types and require requests in increasing order."
    },
    {
      "id": "Jul25-Q24a",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q24a",
      "part": "B",
      "unit": 4,
      "marks": 8,
      "pairGroup": "Jul25-Q24",
      "question": "What are the different accessing methods of a file?",
      "outline": "1. Sequential Access: Records processed in order one after another via read_next / write_next / reset (like tape or stream I/O).\n2. Direct (Random/Relative) Access: File viewed as numbered sequence of fixed-length blocks; read(n) / write(n) / position(n) jump directly to block n in O(1) (used by databases).\n3. Indexed (and Indexed-Sequential) Access: Builds an index of keys/pointers to file blocks; binary search on index locates block for direct access (multi-level index for large files)."
    },
    {
      "id": "Jul25-Q24b",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q24b",
      "part": "B",
      "unit": 4,
      "marks": 8,
      "pairGroup": "Jul25-Q24",
      "question": "Explain the role and significance of the LDT and GDP in memory segmentation and how they help in managing memory efficiently.\n\n*(Source print typo: 'GDP' is a typo for 'GDT' — Global Descriptor Table.)*",
      "outline": "Note: 'GDP' in the question is a print typo for GDT (Global Descriptor Table).\n1. GDT (Global Descriptor Table): System-wide table (pointed to by GDTR) holding segment descriptors shared across the OS and all tasks (kernel code/data, TSS, and pointers to LDTs).\n2. LDT (Local Descriptor Table): Per-process/task descriptor table (pointed to by LDTR) holding private code, data, and stack segment descriptors for that process.\n3. Significance & Efficiency: Enables hardware-enforced per-segment base/limit bounds checking, privilege rings (DPL/CPL/RPL), safe inter-process isolation (private LDTs) alongside controlled OS/shared-library sharing (GDT), and paged segmentation."
    },
    {
      "id": "Jul25-Q25a",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q25a",
      "part": "B",
      "unit": 5,
      "marks": 8,
      "pairGroup": "Jul25-Q25",
      "question": "Define and explain the different classifications of computer security.",
      "outline": "1. Physical Security: Protecting server rooms, hardware, storage media, and terminals from theft/tampering.\n2. Human Security: Guarding against phishing, social engineering, insider threats, and weak password practices.\n3. Operating System Security: Kernel-level protection against accidental/malicious resource misuse, privilege escalation, and malware.\n4. Network Security: Protecting data in transit and network perimeters via TLS/encryption, firewalls, IDS/IPS, and authentication.\nAlso relate to CIA triad (Confidentiality, Integrity, Availability)."
    },
    {
      "id": "Jul25-Q25b",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q25b",
      "part": "B",
      "unit": 5,
      "marks": 8,
      "pairGroup": "Jul25-Q25",
      "question": "Explain the concept of protection mechanism in operating systems and illustrate the use of protection domain and access control list with suitable examples.",
      "outline": "1. Protection Mechanism: Internal OS controls enforcing policies governing which subjects may perform which operations on objects (policy vs mechanism).\n2. Protection Domain: Set of (object, rights) pairs defining the privileges available to a process at any time (e.g., UNIX UID/GID domain switching via setuid; dual user/kernel domains).\n3. Access Control List (ACL): Column-wise realization of the Access Matrix stored with each object (e.g., file report.txt ACL: {Alice: RW, Bob: R, Group_Dev: R}). Easy to audit/revoke per file."
    },
    {
      "id": "Jul25-Q26",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q26",
      "part": "C",
      "unit": 3,
      "marks": 15,
      "pairGroup": "Jul25-PartC",
      "question": "Consider the following resource allocation graph.\n[Diagram: Processes P1, P2, P3 (top), P4, P5 (bottom); Resources R1 (3 instances), R2 (2 instances), R3 (1 instance), R4 (2 instances). Allocation edges: R1->P1, R2->P2, R2->P4, R3->P3, R4->P4, R4->P5. Request edges: P1->R2, P2->R3, P3->R4, P4->R1, P5 has none.]\n(a) Convert it to the matrix representation (i.e., Allocation, Request and Available). [5 Marks]\n(b) Do a step-by-step execution of the deadlock detection algorithm. For each step, add and remove the directed edges, and redraw the resource allocation graph. [7 Marks]\n(c) Is there a deadlock? If there is a deadlock, which processes are involved? [3 Marks]\n\n*(Note: Source paper misprints CO=1 in the margin despite this being a Unit 3 Deadlock Detection question.)*",
      "outline": "(a) Matrix Representation (R1, R2, R3, R4; Total = [3, 2, 1, 2]):\n- Allocation: P1=[1,0,0,0], P2=[0,1,0,0], P3=[0,0,1,0], P4=[0,1,0,1], P5=[0,0,0,1] (Sum = [1,2,1,2]).\n- Request: P1=[0,1,0,0], P2=[0,0,1,0], P3=[0,0,0,1], P4=[1,0,0,0], P5=[0,0,0,0].\n- Available = Total - Sum(Alloc) = [2, 0, 0, 0].\n(b) Step-by-Step Execution (Work = [2,0,0,0]):\n- Step 1: P5 has Request [0,0,0,0] <= Work; P5 finishes, removes R4->P5 -> Work = [2, 0, 0, 1].\n- Step 2: P4 has Request [1,0,0,0] <= Work; grant R1->P4 (convert P4->R1), P4 finishes, removes R1->P4, R2->P4, R4->P4 -> Work = [2, 1, 0, 2].\n- Step 3: P3 has Request [0,0,0,1] <= Work; convert P3->R4 to R4->P3, P3 finishes, removes R4->P3, R3->P3 -> Work = [2, 1, 1, 2].\n- Step 4: P2 has Request [0,0,1,0] <= Work; convert P2->R3 to R3->P2, P2 finishes, removes R3->P2, R2->P2 -> Work = [2, 2, 1, 2].\n- Step 5: P1 has Request [0,1,0,0] <= Work; convert P1->R2 to R2->P1, P1 finishes, removes R2->P1, R1->P1 -> Work = [3, 2, 1, 2].\n(c) Deadlock Check: NO DEADLOCK. All 5 processes finish (e.g., <P5, P4, P3, P2, P1> or <P4, P5, P3, P2, P1>). Even though P1->R2->P2->R3->P3->R4->P4->R1->P1 forms a cycle, multi-instance resources allow full graph reduction.",
      "isOptionalBackup": true
    },
    {
      "id": "Jul25-Q27",
      "paper": "Jul 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q27",
      "part": "C",
      "unit": 4,
      "marks": 15,
      "pairGroup": "Jul25-PartC",
      "question": "Consider a disk queue with requests for I/O to blocks on cylinders\n93,183, 37,122, 14, 124, 65, 67\nIf the disk head is start at 53, then find out the total head movement with respect to\n(i) FCFS [3 Marks],\n(ii) SSTF [3 Marks],\n(iii) SCAN [3 Marks],\n(iv) C-SCAN [3 Marks] and\n(v) LOOK scheduling [3 Marks]\n\n*(Notes: Queue uses 93 instead of Silberschatz's 98; disk bounds 0-199 and initial head direction are omitted.)*",
      "outline": "Inputs: Queue = [93, 183, 37, 122, 14, 124, 65, 67], head = 53. Standard assumption: tracks 0-199, initial direction UP (toward 199).\n(i) FCFS: 53->93->183->37->122->14->124->65->67 = 40+90+146+85+108+110+59+2 = 640 cylinders.\n(ii) SSTF: 53->65->67->93->122->124->183->37->14 = 12+2+26+29+2+59+146+23 = 299 cylinders (note: |93-67|=26 < |37-67|=30, unlike 98!).\n(iii) SCAN (up, 0-199): 53->65->67->93->122->124->183->199->37->14 = (199-53)+(199-14) = 146+185 = 331 cylinders (if down first: 236).\n(iv) C-SCAN (up, 0-199): 53->65->67->93->122->124->183->199->0->14->37 = 146+199+37 = 382 cylinders (183 if 199->0 flyback excluded; if down first: 386).\n(v) LOOK (up): 53->65->67->93->122->124->183->37->14 = (183-53)+(183-14) = 130+169 = 299 cylinders (if down first: 208)."
    },
    {
      "id": "Nov25-Q21a",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q21a",
      "part": "B",
      "unit": 1,
      "marks": 8,
      "pairGroup": "Nov25-Q21",
      "question": "i. Explain the major operating system services. How are they implemented using system calls? (4 Marks)\nii. Explain the steps involved in system booting. Describe the role of the bootstrap program and bootloader. (4 Marks)",
      "outline": "i. OS Services & System Calls: Program execution (fork/exec/wait), I/O operations & File-system manipulation (open/read/write/close), Communications (pipe/shmget/send), Error detection, Resource allocation, Accounting/Logging, Protection & Security (chmod/setuid). User programs invoke library wrappers that trap into kernel mode to run OS service handlers.\nii. System Booting: Power-on/reset -> CPU executes firmware/BIOS/UEFI bootstrap program from ROM -> POST hardware check & device init -> Bootstrap locates and loads bootloader (e.g., GRUB) from MBR/GPT EFI partition -> Bootloader loads OS kernel and initramfs into RAM -> Transfers execution to kernel initialization (init/systemd)."
    },
    {
      "id": "Nov25-Q21b",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q21b",
      "part": "B",
      "unit": 1,
      "marks": 8,
      "pairGroup": "Nov25-Q21",
      "question": "i. Compare and contrast contiguous and non-contiguous memory allocation techniques. (4 Marks)\nii. Explain different storage device hierarchy and the role of OS in managing secondary and tertiary storage. (4 Marks)",
      "outline": "i. Contiguous vs Non-Contiguous: Contiguous allocates one consecutive block per process (base+limit registers, fast address translation, suffers external fragmentation and relocation/growth issues). Non-contiguous (paging, segmentation) splits process across scattered frames/segments (eliminates/reduces external fragmentation, enables virtual memory & sharing, needs page/segment tables & TLB).\nii. Storage Hierarchy: Registers -> L1/L2/L3 Cache -> Main Memory (RAM) -> NVM/SSD -> Magnetic Disk (secondary) -> Optical/Tape (tertiary). OS manages secondary/tertiary storage via free-space management, disk scheduling, swap/virtual memory backing, file systems, and backup/archival mounting."
    },
    {
      "id": "Nov25-Q22a",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q22a",
      "part": "B",
      "unit": 2,
      "marks": 8,
      "pairGroup": "Nov25-Q22",
      "question": "i. Explain process states with a neat process state transition diagram. (4 Marks)\nii. Analyze the differences between a process and a program. How does the PCB (Process Control Block) help in efficient process management? (4 Marks)",
      "outline": "i. Process States: New -> Ready (admitted) -> Running (dispatched) -> Waiting (I/O or event wait -> Ready on completion) / Ready (interrupt/quantum expired) -> Terminated (exit). Draw 5-state transition diagram.\nii. Program vs Process & PCB: Program is a passive executable file on disk; Process is an active entity in execution with PC, stack, heap, registers, and allocated resources. PCB stores all per-process kernel state so the OS can pause/resume processes cleanly during context switches and track scheduling/accounting/open files."
    },
    {
      "id": "Nov25-Q22b",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q22b",
      "part": "B",
      "unit": 2,
      "marks": 8,
      "pairGroup": "Nov25-Q22",
      "question": "Explain threads in operating systems. Discuss their advantages over processes with suitable examples. Differentiate between many-to-one, one-to-one, and many-to-many threading models. Apply them to a banking application example and justify which model would be most efficient.",
      "outline": "1. Threads & Advantages: Lightweight unit of CPU utilization sharing code/data/files of a process while keeping private PC/registers/stack. Advantages: responsiveness, resource sharing, economy (cheaper creation/context switch than processes), multicore scalability.\n2. Threading Models: Many-to-One (user threads -> 1 kernel thread; fast switch, blocking syscall stalls all, no multicore parallelism), One-to-One (1:1 kernel thread; true multicore concurrency, non-blocking syscalls, kernel overhead per thread), Many-to-Many (M user threads multiplexed on N kernel threads; avoids blocking stall while bounding kernel resources).\n3. Banking Application: Handling concurrent client deposits/withdrawals/queries on shared account DB benefits from One-to-One (true multicore throughput and non-blocking I/O on modern OSes like Linux/Windows) or Many-to-Many (bounded thread pool under high request spikes)."
    },
    {
      "id": "Nov25-Q23a",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q23a",
      "part": "B",
      "unit": 3,
      "marks": 8,
      "pairGroup": "Nov25-Q23",
      "question": "Analyze how different CPU scheduling algorithms (FCFS, SJF, Priority) affect average waiting time and turnaround time. Given a sample set of processes, evaluate which is the best choice. Consider the following set of 4 processes that arrive at time 0. Lower number indicates higher priority.\n\n| Process | Burst Time (ms) | Priority |\n|---|---:|---:|\n| P1 | 24 | 3 |\n| P2 | 3 | 1 |\n| P3 | 3 | 4 |\n| P4 | 4 | 2 |",
      "outline": "All processes arrive at AT = 0.\n1. FCFS (P1 -> P2 -> P3 -> P4):\n- CT: P1=24, P2=27, P3=30, P4=34; WT: P1=0, P2=24, P3=27, P4=30.\n- Avg WT = 81/4 = 20.25 ms, Avg TAT = 115/4 = 28.75 ms (suffers convoy effect from P1).\n2. SJF (P2 -> P3 -> P4 -> P1):\n- CT: P2=3, P3=6, P4=10, P1=34; WT: P2=0, P3=3, P4=6, P1=10.\n- Avg WT = 19/4 = 4.75 ms, Avg TAT = 53/4 = 13.25 ms.\n3. Priority (P2[1] -> P4[2] -> P1[3] -> P3[4]):\n- CT: P2=3, P4=7, P1=31, P3=34; WT: P2=0, P4=3, P1=7, P3=31.\n- Avg WT = 41/4 = 10.25 ms, Avg TAT = 75/4 = 18.75 ms.\nEvaluation: SJF is the best choice here, achieving the minimum Avg WT (4.75 ms) and Avg TAT (13.25 ms)."
    },
    {
      "id": "Nov25-Q23b",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q23b",
      "part": "B",
      "unit": 3,
      "marks": 8,
      "pairGroup": "Nov25-Q23",
      "question": "Analyze the four necessary conditions for deadlock with examples. Evaluate whether breaking just one condition is sufficient to prevent deadlocks in practice.",
      "outline": "1. Four Coffman Conditions with Examples: Mutual Exclusion (single printer), Hold and Wait (Process A holds tape drive while requesting disk), No Preemption (database lock cannot be forcibly revoked), Circular Wait (P1 waits for P2's mutex, P2 waits for P1's mutex).\n2. Evaluation: Theoretically, since all four conditions must hold simultaneously, breaking ANY ONE condition is strictly sufficient to make deadlock impossible. In practice, breaking Mutual Exclusion is often impossible for non-sharable devices, breaking Hold-and-Wait or No-Preemption lowers resource utilization or risks rollback/starvation, so breaking Circular Wait via strict resource-ordering locks is the most practical prevention approach."
    },
    {
      "id": "Nov25-Q24a",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q24a",
      "part": "B",
      "unit": 4,
      "marks": 8,
      "pairGroup": "Nov25-Q24",
      "question": "A disk has 200 tracks numbered 0–199. The disk head is currently positioned at track 53, moving towards higher tracks.\nThe queue of track requests (in order) is: 98, 183, 37, 122, 14, 124, 65, 67\n(i) Calculate the total head movement (in tracks) using the following disk scheduling algorithms: (6 Marks)\n- SCAN\n- C-SCAN\n- LOOK\n(ii) Based on your results, evaluate which algorithm provides the best balance between fairness and efficiency. (2 Marks)",
      "outline": "(i) Head = 53, direction = UP (toward 199), tracks 0-199, queue = [98, 183, 37, 122, 14, 124, 65, 67]:\n- SCAN: 53->65->67->98->122->124->183->199->37->14 = (199-53)+(199-14) = 146+185 = 331 tracks.\n- C-SCAN: 53->65->67->98->122->124->183->199->0->14->37 = (199-53)+199+37 = 382 tracks (183 tracks if 199->0 return jump excluded).\n- LOOK: 53->65->67->98->122->124->183->37->14 = (183-53)+(183-14) = 130+169 = 299 tracks.\n(ii) Evaluation: LOOK achieves the lowest total head movement (299 tracks) by avoiding unnecessary boundary seeks to 0/199, while C-SCAN provides uniform wait times / fairness (no middle-track bias). Thus LOOK (or C-LOOK for fairness + efficiency) best balances efficiency and predictability."
    },
    {
      "id": "Nov25-Q24b",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q24b",
      "part": "B",
      "unit": 4,
      "marks": 8,
      "pairGroup": "Nov25-Q24",
      "question": "Compare and evaluate contiguous memory allocation vs segmentation vs paging. Which method balances flexibility and efficiency best in large systems?",
      "outline": "1. Comparison across Fragmentation, Hardware Translation, Sharing/Protection, Address Space:\n- Contiguous: external fragmentation, base/limit check, poor flexibility.\n- Segmentation: no internal fragmentation, suffers external fragmentation, matches logical modules & protection/sharing.\n- Paging: eliminates external fragmentation, minor internal fragmentation (last page), fixed frames easy to manage, enables virtual memory & demand paging.\n2. Evaluation: Paging (especially multi-level/hashed paging or paged segmentation as in x86-64) balances physical memory efficiency and virtual-memory flexibility best in large modern OSes."
    },
    {
      "id": "Nov25-Q25a",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q25a",
      "part": "B",
      "unit": 5,
      "marks": 8,
      "pairGroup": "Nov25-Q25",
      "question": "Given a system with subjects (users) and objects (files), apply the Access Matrix model to represent different access rights. Discuss its advantages and limitations.",
      "outline": "1. Representation: Construct a concrete matrix with subjects/domains (e.g., User1, User2, Admin) as rows and objects (F1, F2, F3, Printer) as columns, populating cells with rights like {read, write, execute, owner, copy(*)} and domain-switch rights.\n2. Implementation Mapping: ACLs (columns) vs Capability Lists (rows).\n3. Advantages: Formal, clear policy specification, supports dynamic right transfer (copy/owner/control).\n4. Limitations: Large sparse matrix wastes space if stored globally, revocation is difficult with capabilities, and policy enforcement requires careful reference-monitor mediation."
    },
    {
      "id": "Nov25-Q25b",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q25b",
      "part": "B",
      "unit": 5,
      "marks": 8,
      "pairGroup": "Nov25-Q25",
      "question": "Analyze the various program threats such as Trojan horse, trapdoor, logic bomb, and virus. How do they exploit system vulnerabilities?",
      "outline": "1. Trojan Horse: Masquerades as benign software, exploiting user trust and inherited user privileges to exfiltrate data or drop malware.\n2. Trapdoor (Backdoor): Hidden developer/attacker entry point bypassing standard authentication checks.\n3. Logic Bomb: Triggered by specific conditions/dates inside trusted code, exploiting legitimate execution privileges for sabotage.\n4. Virus: Attaches self-replicating code to executables/boot sectors/macros, exploiting write permissions and unvalidated execution paths to spread and corrupt systems."
    },
    {
      "id": "Nov25-Q26",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q26",
      "part": "C",
      "unit": 3,
      "marks": 15,
      "pairGroup": "Nov25-PartC",
      "question": "A system has 5 processes (P0-P4) and 3 resource types A, B, C. The following data is given:\n\n| Process | Allocation (A B C) | Maximum (A B C) |\n|---|---|---|\n| P0 | 0 1 0 | 7 5 3 |\n| P1 | 2 0 0 | 3 2 2 |\n| P2 | 3 0 2 | 9 0 2 |\n| P3 | 2 1 1 | 2 2 2 |\n| P4 | 0 0 2 | 4 3 3 |\n\nAvailable Resources = (3, 3, 2)\n(a) Find the Need matrix for all processes. (5 Marks)\n(b) Check if the system is in a safe state. If yes, give the safe sequence. (5 Marks)\n(c) Suppose P1 requests (1,0,2). Check whether the request can be granted immediately. (5 Marks)",
      "outline": "(a) Need Matrix (Max - Allocation):\n- P0: (7, 4, 3)\n- P1: (1, 2, 2)\n- P2: (6, 0, 0)\n- P3: (0, 1, 1)\n- P4: (4, 3, 1)\n(b) Safe State Check (Work = [3, 3, 2]):\n- P1 (Need [1,2,2] <= [3,3,2]) -> Work = [5, 3, 2]\n- P3 (Need [0,1,1] <= [5,3,2]) -> Work = [7, 4, 3]\n- P4 (Need [4,3,1] <= [7,4,3]) -> Work = [7, 4, 5]\n- P0 (Need [7,4,3] <= [7,4,5]) -> Work = [7, 5, 5]\n- P2 (Need [6,0,0] <= [7,5,5]) -> Work = [10, 5, 7]\nYes, system is in a SAFE state. Safe sequence: <P1, P3, P4, P0, P2> (or <P1, P3, P0, P2, P4>).\n(c) Request P1 = (1, 0, 2):\n- Request (1,0,2) <= Need[P1] (1,2,2) and <= Available (3,3,2).\n- Pretend state: Available' = (2, 3, 0), Alloc'[P1] = (3, 0, 2), Need'[P1] = (0, 2, 0).\n- Safety check from Work = [2, 3, 0]: P1 ([0,2,0] <= [2,3,0]) -> Work = [5, 3, 2], then P3 -> [7, 4, 3], P4 -> [7, 4, 5], P0 -> [7, 5, 5], P2 -> [10, 5, 7].\nYes, safe sequence <P1, P3, P4, P0, P2> exists, so P1's request (1,0,2) CAN be granted immediately.",
      "isOptionalBackup": true
    },
    {
      "id": "Nov25-Q27",
      "paper": "Nov 2025",
      "paperCode": "21CSC202J",
      "qNum": "Q27",
      "part": "C",
      "unit": 4,
      "marks": 15,
      "pairGroup": "Nov25-PartC",
      "question": "Explain first in first out page replacement algorithm and optimal page replacement algorithm and find out the page faults for the following string 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1 and number of frames as 3 by using FIFO page replacement algorithm and optimal page replacement algorithm. (10 Marks)\nExplain the concept of thrashing in the OS. (5 Marks)",
      "outline": "1. FIFO Explanation & Trace (frames = 3, 20 refs):\n- Evicts the oldest loaded page in memory (queue order).\n- Frame states on faults (15 faults, 5 hits): 7, 0, 1 -> [7,0,1]; 2->[2,0,1]; 0(hit); 3->[2,3,1]; 0->[2,3,0]; 4->[4,3,0]; 2->[4,2,0]; 3->[4,2,3]; 0->[0,2,3]; 3(hit); 2(hit); 1->[0,1,3]; 2->[0,1,2]; 0(hit); 1(hit); 7->[7,1,2]; 0->[7,0,2]; 1->[7,0,1].\n- FIFO Page Faults = 15 (Hit ratio = 5/20 = 25%, Miss ratio = 75%).\n2. Optimal Explanation & Trace (frames = 3, 20 refs):\n- Evicts the page that will not be used for the longest time in the future.\n- Faults (9 faults, 11 hits): 7, 0, 1 -> [7,0,1]; 2->[2,0,1]; 0(hit); 3->[2,0,3]; 0(hit); 4->[2,4,3]; 2(hit); 3(hit); 0->[2,0,3]; 3(hit); 2(hit); 1->[2,0,1]; 2(hit); 0(hit); 1(hit); 7->[7,0,1]; 0(hit); 1(hit).\n- Optimal Page Faults = 9 (Hit ratio = 11/20 = 55%, Miss ratio = 45%).\n3. Thrashing (5 Marks): Excessive paging activity where processes spend more time swapping pages in/out of disk than executing instructions because combined working sets exceed available physical frames; mitigated via Working-Set model or Page-Fault Frequency (PFF) control."
    }
  ],
  "watchPlan": [
    {
      "unit": 1,
      "priority": "MUST",
      "channel": "4G",
      "num": "#3",
      "url": "https://www.youtube.com/watch?v=6reB713n2Co&list=PLOmHrZkA584-HBeH4mr_q-yto_8GBkN4T&index=3",
      "title": "System Calls in Tamil",
      "length": "8:35",
      "why": "4/6 papers; MCQs every paper"
    },
    {
      "unit": 1,
      "priority": "MUST",
      "channel": "4G",
      "num": "#1",
      "url": "https://www.youtube.com/watch?v=bZyszKmgz2c&list=PLOmHrZkA584-HBeH4mr_q-yto_8GBkN4T&index=1",
      "title": "Structure of Operating Systems (Monolithic/Layered/Microkernel)",
      "length": "7:34",
      "why": "3/6 papers - Q21b"
    },
    {
      "unit": 1,
      "priority": "IF TIME",
      "channel": "4G",
      "num": "#4",
      "url": "https://www.youtube.com/watch?v=KO4y7cXLmfw&list=PLOmHrZkA584-HBeH4mr_q-yto_8GBkN4T&index=4",
      "title": "Evolution of Operating Systems",
      "length": "7:19",
      "why": "Batch/Time-sharing MCQs"
    },
    {
      "unit": 1,
      "priority": "IF TIME",
      "channel": "4G",
      "num": "#2",
      "url": "https://www.youtube.com/watch?v=Hs-xTO4K9oM&list=PLOmHrZkA584-HBeH4mr_q-yto_8GBkN4T&index=2",
      "title": "System Programs in Tamil",
      "length": "3:42",
      "why": "Quick recap for OS services"
    },
    {
      "unit": 1,
      "priority": "SKIP",
      "channel": "4G",
      "num": "#18-20",
      "url": "",
      "title": "Virtual Machines, Hypervisors & Mobile OS",
      "length": "27:46",
      "why": "0 long Qs in 21CSC202J"
    },
    {
      "unit": 2,
      "priority": "MUST",
      "channel": "Neso",
      "num": "#18",
      "url": "https://www.youtube.com/watch?v=4s2MKuVYKV8&list=PLBlnK6fEyqRiVhbXDGLXDk_OQAeuVcp2O&index=18",
      "title": "Process Control Block (PCB)",
      "length": "7:02",
      "why": "5/6 papers - 82% prediction"
    },
    {
      "unit": 2,
      "priority": "MUST",
      "channel": "Neso",
      "num": "#20",
      "url": "https://www.youtube.com/watch?v=vTgccrbYHYs&list=PLBlnK6fEyqRiVhbXDGLXDk_OQAeuVcp2O&index=20",
      "title": "Context Switch",
      "length": "10:34",
      "why": "May23 & Jul25 Q22a"
    },
    {
      "unit": 2,
      "priority": "MUST",
      "channel": "4G",
      "num": "#6",
      "url": "https://www.youtube.com/watch?v=vh3lVYIBafw&list=PLOmHrZkA584-HBeH4mr_q-yto_8GBkN4T&index=6",
      "title": "Thread & Multithreading Models",
      "length": "7:25",
      "why": "Nov25 Q22b"
    },
    {
      "unit": 2,
      "priority": "IF TIME",
      "channel": "Neso",
      "num": "#58",
      "url": "https://www.youtube.com/watch?v=gYCiTtgGR5Q&list=PLBlnK6fEyqRiVhbXDGLXDk_OQAeuVcp2O&index=58",
      "title": "Peterson's Solution",
      "length": "21:31",
      "why": "May23/Nov24/May25 Q22b"
    },
    {
      "unit": 2,
      "priority": "IF TIME",
      "channel": "GS",
      "num": "#28",
      "url": "https://www.youtube.com/watch?v=qMQsd7Iy5jo&list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p&index=28",
      "title": "Critical Section Problem",
      "length": "25:36",
      "why": "Core theory - Nov24 Q22a"
    },
    {
      "unit": 2,
      "priority": "SKIP",
      "channel": "4G",
      "num": "#12",
      "url": "",
      "title": "Dining Philosophers / Classic Sync",
      "length": "14:21",
      "why": "0 long Qs in 21CSC202J"
    },
    {
      "unit": 3,
      "priority": "MUST",
      "channel": "4G",
      "num": "#21",
      "url": "https://www.youtube.com/watch?v=5dL33_KNack&list=PLOmHrZkA584-HBeH4mr_q-yto_8GBkN4T&index=21",
      "title": "CPU Scheduling Problems (Part 1)",
      "length": "13:07",
      "why": "5/6 papers - 8M or 15M"
    },
    {
      "unit": 3,
      "priority": "MUST",
      "channel": "4G",
      "num": "#23",
      "url": "https://www.youtube.com/watch?v=bShcaMzs0FU&list=PLOmHrZkA584-HBeH4mr_q-yto_8GBkN4T&index=23",
      "title": "CPU Scheduling Problems (Part 2)",
      "length": "12:32",
      "why": "SJF/Priority/RR Gantt + WT/TAT"
    },
    {
      "unit": 3,
      "priority": "MUST",
      "channel": "4G",
      "num": "#5",
      "url": "https://www.youtube.com/watch?v=Uk88KGy8xxs&list=PLOmHrZkA584-HBeH4mr_q-yto_8GBkN4T&index=5",
      "title": "Deadlock Prevention, Avoidance & Recovery",
      "length": "13:39",
      "why": "May25/Jul25/Nov25 Q23b"
    },
    {
      "unit": 3,
      "priority": "MUST",
      "channel": "4G",
      "num": "#7",
      "url": "https://www.youtube.com/watch?v=RQnsMwZeOVU&list=PLOmHrZkA584-HBeH4mr_q-yto_8GBkN4T&index=7",
      "title": "Banker's Algorithm in Tamil",
      "length": "20:29",
      "why": "15M Part C (Optional backup)"
    },
    {
      "unit": 3,
      "priority": "IF TIME",
      "channel": "GS",
      "num": "#6",
      "url": "https://www.youtube.com/watch?v=2dJdHMpCLIg&list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p&index=6",
      "title": "Process States & Schedulers",
      "length": "20:54",
      "why": "Scheduler MCQs Q9-Q12"
    },
    {
      "unit": 3,
      "priority": "SKIP",
      "channel": "Extra",
      "num": "--",
      "url": "",
      "title": "RMS / EDF Real-Time Deep Dive",
      "length": "20:00",
      "why": "Covered by Deadlock OR"
    },
    {
      "unit": 4,
      "priority": "MUST",
      "channel": "4G",
      "num": "#13",
      "url": "https://www.youtube.com/watch?v=MSyFZmxIqcQ&list=PLOmHrZkA584-HBeH4mr_q-yto_8GBkN4T&index=13",
      "title": "Disk Scheduling (All 6 Algorithms)",
      "length": "15:34",
      "why": "6/6 papers - 98% - 15M Part C"
    },
    {
      "unit": 4,
      "priority": "MUST",
      "channel": "4G",
      "num": "#8",
      "url": "https://www.youtube.com/watch?v=1YcPlLssNsQ&list=PLOmHrZkA584-HBeH4mr_q-yto_8GBkN4T&index=8",
      "title": "Page Replacement: FIFO, LRU, Optimal",
      "length": "10:17",
      "why": "4/6 papers - Nov24 Q24b, Nov25 Q27"
    },
    {
      "unit": 4,
      "priority": "MUST",
      "channel": "4G",
      "num": "#9",
      "url": "https://www.youtube.com/watch?v=GQVVxPzBHyU&list=PLOmHrZkA584-HBeH4mr_q-yto_8GBkN4T&index=9",
      "title": "Paging & Segmentation",
      "length": "8:41",
      "why": "4/6 papers - May25/Jul25/Nov25"
    },
    {
      "unit": 4,
      "priority": "MUST",
      "channel": "4G",
      "num": "#10",
      "url": "https://www.youtube.com/watch?v=Tnqi1cyARjs&list=PLOmHrZkA584-HBeH4mr_q-yto_8GBkN4T&index=10",
      "title": "First Fit, Best Fit, Worst Fit",
      "length": "12:42",
      "why": "3/6 papers + Nov25 MCQ"
    },
    {
      "unit": 4,
      "priority": "MUST",
      "channel": "GS",
      "num": "#61",
      "url": "https://www.youtube.com/watch?v=IyWaK8pbN6A&list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p&index=61",
      "title": "What is Thrashing",
      "length": "8:34",
      "why": "5M Nov25 Q27 + MCQs"
    },
    {
      "unit": 4,
      "priority": "IF TIME",
      "channel": "4G",
      "num": "#11",
      "url": "https://www.youtube.com/watch?v=rYq2a7-fR6I&list=PLOmHrZkA584-HBeH4mr_q-yto_8GBkN4T&index=11",
      "title": "Logical & Physical Address Problem",
      "length": "6:41",
      "why": "Address/page table size MCQs"
    },
    {
      "unit": 4,
      "priority": "IF TIME",
      "channel": "4G",
      "num": "#15",
      "url": "https://www.youtube.com/watch?v=ywcizXNJn3U&list=PLOmHrZkA584-HBeH4mr_q-yto_8GBkN4T&index=15",
      "title": "File Access Methods",
      "length": "5:10",
      "why": "Jul25 Q24a"
    },
    {
      "unit": 4,
      "priority": "IF TIME",
      "channel": "4G",
      "num": "#16",
      "url": "https://www.youtube.com/watch?v=s2KfaG-DRZA&list=PLOmHrZkA584-HBeH4mr_q-yto_8GBkN4T&index=16",
      "title": "Disk Allocation Methods",
      "length": "7:14",
      "why": "May23 Q32b"
    },
    {
      "unit": 4,
      "priority": "SKIP",
      "channel": "4G",
      "num": "#14,17",
      "url": "",
      "title": "Kernel I/O Subsystem & Directory Types",
      "length": "16:30",
      "why": "Rarely tested in 21CSC202J"
    },
    {
      "unit": 5,
      "priority": "MUST",
      "channel": "GS",
      "num": "#89",
      "url": "https://www.youtube.com/watch?v=DKb7KhfoZmU&list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p&index=89",
      "title": "Protection & Security (Access Matrix, Threats)",
      "length": "20:54",
      "why": "Covers 100% of Q25 - 4/6 papers"
    },
    {
      "unit": 5,
      "priority": "IF TIME",
      "channel": "4G",
      "num": "#22",
      "url": "https://www.youtube.com/watch?v=ASGjogz5iEk&list=PLOmHrZkA584-HBeH4mr_q-yto_8GBkN4T&index=22",
      "title": "OS Important Questions Overview",
      "length": "9:18",
      "why": "Final checklist"
    }
  ],
  "formulas": [
    {
      "unit": 1,
      "id": "amdahl",
      "name": "Amdahl's Law (Parallel Speedup)",
      "formula": "\\text{Speedup} \\le \\frac{1}{(1 - p) + \\frac{p}{N}}",
      "tip": "p = parallel fraction (e.g. 0.80), N = cores (e.g. 4 -> 1/(0.2 + 0.2) = 2.5x, Nov24 Q4)"
    },
    {
      "unit": 2,
      "id": "fork",
      "name": "fork() Total & Child Processes",
      "formula": "\\text{Total Processes} = 2^n, \\quad \\text{Child Processes} = 2^n - 1",
      "tip": "For n sequential fork() calls in a loop (Jun23 Q3, Nov24 Q7)"
    },
    {
      "unit": 3,
      "id": "tat",
      "name": "Turn-Around Time (TAT)",
      "formula": "\\text{TAT}_i = \\text{CT}_i - \\text{AT}_i",
      "tip": "CT = Completion Time (right edge of last Gantt block), AT = Arrival Time"
    },
    {
      "unit": 3,
      "id": "wt",
      "name": "Waiting Time (WT) & Averages",
      "formula": "\\text{WT}_i = \\text{TAT}_i - \\text{BT}_i, \\quad \\overline{\\text{WT}} = \\frac{1}{N}\\sum_{i=1}^{N}\\text{WT}_i",
      "tip": "Always verify WT >= 0 for every process"
    },
    {
      "unit": 3,
      "id": "rtime",
      "name": "Response Time & Throughput",
      "formula": "\\text{RT}_i = \\text{First CPU}_i - \\text{AT}_i, \\quad \\text{Throughput} = \\frac{N}{\\text{Total Time}}",
      "tip": "In non-preemptive scheduling (FCFS/SJF), Response Time = Waiting Time"
    },
    {
      "unit": 3,
      "id": "cpuutil",
      "name": "CPU Utilization",
      "formula": "\\text{CPU Util} = \\left(1 - \\frac{\\text{Idle Time}}{\\text{Total Time}}\\right) \\times 100\\%",
      "tip": "If no idle gaps in Gantt chart, CPU Utilization = 100%"
    },
    {
      "unit": 3,
      "id": "need",
      "name": "Banker's Need Matrix & Work Update",
      "formula": "\\text{Need}[i][j] = \\text{Max}[i][j] - \\text{Alloc}[i][j], \\quad \\text{Work} \\leftarrow \\text{Work} + \\text{Alloc}[i]",
      "tip": "Process i can run when Need[i] <= Work for all resource types"
    },
    {
      "unit": 3,
      "id": "req",
      "name": "Banker's Resource Request Rule",
      "formula": "\\text{Req}_i \\le \\text{Need}_i \\;\\land\\; \\text{Req}_i \\le \\text{Avail} \\;\\Rightarrow\\; \\text{Avail}' = \\text{Avail} - \\text{Req}_i",
      "tip": "Check BOTH conditions before pretending to allocate and running Safety test"
    },
    {
      "unit": 4,
      "id": "seek",
      "name": "Total Seek Distance (FCFS / SSTF)",
      "formula": "\\text{Total Seek} = \\sum_{i=1}^{k} |\\text{Head}_i - \\text{Head}_{i-1}|",
      "tip": "Always write each |a - b| difference explicitly on the answer sheet"
    },
    {
      "unit": 4,
      "id": "scan",
      "name": "SCAN & C-SCAN Shortcut Check (0 to M-1)",
      "formula": "\\text{SCAN} = |(M-1)-H_0| + |(M-1)-L_{\\min}|, \\quad \\text{C-SCAN} = |(M-1)-H_0| + (M-1) + L_{\\text{wrap}}",
      "tip": "Use this to double-check your step-by-step sum (e.g. M=200 -> M-1=199)"
    },
    {
      "unit": 4,
      "id": "look",
      "name": "LOOK & C-LOOK Shortcut Check",
      "formula": "\\text{LOOK} = |R_{\\max}-H_0| + |R_{\\max}-L_{\\min}|, \\quad \\text{C-LOOK} = |R_{\\max}-H_0| + |R_{\\max}-L_{\\min}| + |L_{\\text{wrap}}-L_{\\min}|",
      "tip": "LOOK/C-LOOK stop at the last request — never go to 0 or 199"
    },
    {
      "unit": 4,
      "id": "pfr",
      "name": "Page Fault Rate, Miss Ratio & Hit Ratio",
      "formula": "\\text{Miss Ratio} = \\frac{\\text{Faults}}{N}, \\quad \\text{Hit Ratio} = \\frac{\\text{Hits}}{N}, \\quad \\text{Hits} + \\text{Faults} = N",
      "tip": "FIFO can suffer Belady's Anomaly; LRU & Optimal never do (Nov24 Q24b)"
    },
    {
      "unit": 4,
      "id": "eat-tlb",
      "name": "Effective Access Time (with TLB)",
      "formula": "\\text{EAT} = h(t_{\\text{TLB}} + t_{\\text{mem}}) + (1 - h)(t_{\\text{TLB}} + 2t_{\\text{mem}})",
      "tip": "h = TLB hit ratio; a TLB miss needs 2 memory reads (page table + actual data)"
    },
    {
      "unit": 4,
      "id": "eat-pf",
      "name": "Effective Access Time (with Page Faults)",
      "formula": "\\text{EAT} = (1 - p)\\cdot t_{\\text{mem}} + p \\cdot t_{\\text{page fault}}",
      "tip": "p = page fault probability (0 <= p <= 1)"
    },
    {
      "unit": 4,
      "id": "page",
      "name": "Paging: Page Number, Offset & Physical Address",
      "formula": "p = \\left\\lfloor \\frac{\\text{LA}}{\\text{Page Size}} \\right\\rfloor, \\quad d = \\text{LA} \\bmod \\text{Page Size}, \\quad \\text{PA} = f \\times \\text{Page Size} + d",
      "tip": "Offset d never changes during translation — only page p maps to frame f"
    },
    {
      "unit": 4,
      "id": "bits",
      "name": "Address Bit Split & Page Table Size",
      "formula": "d = \\log_2(\\text{Page Size}), \\quad \\text{Pages} = \\frac{2^m}{\\text{Page Size}}, \\quad \\text{PT Size} = \\text{Pages} \\times \\text{PTE Size}",
      "tip": "Used in MCQs (Jun23 Q11: 32 segments x 1KB = 5+10 = 15 bits; Jul25 Q16)"
    },
    {
      "unit": 4,
      "id": "memfit",
      "name": "Internal & External Fragmentation",
      "formula": "\\text{Internal} = \\text{Block} - \\text{Process}, \\quad \\text{External} = \\sum \\text{Free Holes} - \\text{Requested Size}",
      "tip": "Best Fit leaves smallest holes; Worst Fit leaves largest holes (Nov24 Q24a)"
    },
    {
      "unit": 5,
      "id": "acl",
      "name": "Access Matrix: ACL vs Capability List",
      "formula": "\\text{ACL} = \\text{Column (per Object)}, \\quad \\text{Capability List} = \\text{Row (per Domain)}",
      "tip": "Principle of Least Privilege: grant minimum rights needed for the task"
    }
  ],
  "flashcards": [
    {
      "id": "fc1",
      "unit": 1,
      "q": "5 categories of system calls?",
      "a": "Process Control, File Management, Device Management, Information Maintenance, Communications"
    },
    {
      "id": "fc2",
      "unit": 1,
      "q": "Monolithic vs Microkernel - 1 line?",
      "a": "Monolithic: all OS services in kernel space (fast, hard to maintain). Microkernel: minimal kernel + services in user space via IPC (modular/safe, IPC overhead)."
    },
    {
      "id": "fc3",
      "unit": 2,
      "q": "5 key fields of a PCB?",
      "a": "Process state, PID, Program Counter, CPU Registers, Memory management info (page table / base-limit)"
    },
    {
      "id": "fc4",
      "unit": 2,
      "q": "3 requirements of Critical Section?",
      "a": "1) Mutual Exclusion  2) Progress  3) Bounded Waiting"
    },
    {
      "id": "fc5",
      "unit": 2,
      "q": "Many-to-One threading - main drawback?",
      "a": "One blocking system call blocks ALL user threads because the kernel sees only 1 kernel thread."
    },
    {
      "unit": 3,
      "q": "4 Necessary Conditions for Deadlock?",
      "a": "1) Mutual Exclusion  2) Hold & Wait  3) No Preemption  4) Circular Wait"
    },
    {
      "id": "fc6",
      "unit": 3,
      "q": "Banker's Need matrix formula?",
      "a": "Need[i][j] = Max[i][j] - Allocation[i][j]"
    },
    {
      "id": "fc7",
      "unit": 3,
      "q": "Preemptive SJF is called?",
      "a": "SRTF (Shortest Remaining Time First) - gives minimum average waiting time."
    },
    {
      "id": "fc8",
      "unit": 4,
      "q": "SCAN vs C-SCAN - key difference?",
      "a": "SCAN reverses at the disk end and services on the way back. C-SCAN jumps back to 0 without servicing, giving uniform wait times."
    },
    {
      "id": "fc9",
      "unit": 4,
      "q": "Belady's Anomaly - which algorithm?",
      "a": "FIFO. Increasing frames can increase page faults. LRU and Optimal are stack algorithms and never suffer Belady's anomaly."
    },
    {
      "id": "fc10",
      "unit": 4,
      "q": "Thrashing - cause and fix?",
      "a": "Cause: Too many processes -> frames too small -> page faults explode -> CPU utilization drops. Fix: Working-Set model or Page-Fault Frequency (reduce multiprogramming)."
    },
    {
      "id": "fc11",
      "unit": 4,
      "q": "Internal vs External fragmentation?",
      "a": "Internal: wasted space inside an allocated block/page. External: free memory split into small non-contiguous holes."
    },
    {
      "id": "fc12",
      "unit": 5,
      "q": "Access Matrix rows vs columns?",
      "a": "Rows = Domains (subjects/users). Columns = Objects (files/devices). Entry = access rights (r, w, x, own)."
    },
    {
      "id": "fc13",
      "unit": 5,
      "q": "Trojan Horse vs Trapdoor vs Logic Bomb?",
      "a": "Trojan: useful-looking app hiding malware. Trapdoor: secret entry bypassing auth. Logic Bomb: triggers on a specific condition/date."
    },
    {
      "id": "fc14",
      "unit": 5,
      "q": "Principle of Least Privilege?",
      "a": "Every user/program should operate with the bare minimum privileges needed to complete its task."
    }
  ],
  "studyPlan": [
    {
      "id": "plan-q27",
      "order": 1,
      "tier": "priority",
      "q": "Q27 (15M)",
      "unit": 4,
      "topic": "Disk Scheduling (FCFS/SSTF/SCAN/C-SCAN/LOOK/C-LOOK) + Page Replacement (FIFO/LRU/Optimal) + Thrashing",
      "marks": 15,
      "estMinutes": 60,
      "learningCurve": "Easy",
      "pred": "98%",
      "defaultEnabled": true,
      "why": "Came in 6 of 6 papers. Pure subtraction & box-filling — easiest 15/15 in the paper.",
      "howToStudy": "Watch 4G #13 (15m at 1x / 10m at 1.5x) & 4G #8 (10m). Step through Nov24 Q26 & Nov25 Q27 in the Visual Lab.",
      "expectedQ": "Compute total head movement for SCAN/C-SCAN/LOOK, or FIFO/Optimal page faults + Thrashing.",
      "practicePyq": "Jul 2025 Q27: Head=53, Queue=[93,183,37,122,14,124,65,67], 0-199. Find FCFS, SSTF, SCAN, C-SCAN, LOOK.",
      "practiceAns": "FCFS: 622 (if head=53: |53-93|+|93-183|+...=622) | SSTF: 53->65->67->37->14->93->122->124->183 = 208 | LOOK(up): 53->65->67->93->122->124->183->37->14 = 299."
    },
    {
      "id": "plan-q25",
      "order": 2,
      "tier": "priority",
      "q": "Q25 (8M)",
      "unit": 5,
      "topic": "Access Matrix + ACL/Capability (a) & Program Threats: Trojan, Trapdoor, Logic Bomb, Virus, Worm (b)",
      "marks": 8,
      "estMinutes": 35,
      "learningCurve": "Easy",
      "pred": "71%",
      "defaultEnabled": true,
      "why": "Shortest unit. In 4 of 4 21CSC202J papers, Q25 was literally Access Matrix or Program Threats.",
      "howToStudy": "Watch GS #89 (21m at 1x / 14m at 1.5x). Memorise the 3x3 Access Matrix + 5 threats table in Learn Fast.",
      "expectedQ": "Apply Access Matrix for subjects/objects with pros & cons OR analyze Trojan, Trapdoor, Logic Bomb, Virus.",
      "practicePyq": "Nov 2025 Q25a: Apply Access Matrix to subjects & objects; discuss advantages and limitations.",
      "practiceAns": "Rows=Domains, Cols=Objects. Rights={r,w,x,own}. Implementation: Global Table, ACL (column), Capability List (row). Limitation: matrix grows sparse & large."
    },
    {
      "id": "plan-q21",
      "order": 3,
      "tier": "priority",
      "q": "Q21 (8M)",
      "unit": 1,
      "topic": "OS Services + System Calls (5 types) + Booting (a) & OS Structures: Monolithic, Layered, Microkernel (b)",
      "marks": 8,
      "estMinutes": 45,
      "learningCurve": "Easy",
      "pred": "82%",
      "defaultEnabled": true,
      "why": "4 of 4 21CSC202J papers tested OS Services / System Calls. Clean bullet-point theory.",
      "howToStudy": "Watch 4G #3 & #1 (16m total). Check the OS Structures SVG in Visual Lab.",
      "expectedQ": "Explain OS services + 5 system call types + bootstrap loader, OR compare Monolithic/Layered/Microkernel.",
      "practicePyq": "Nov 2025 Q21a: Explain major OS services via system calls (4M) + Booting & bootstrap/bootloader (4M).",
      "practiceAns": "Services: Program execution, I/O, File manipulation, Comm, Error detection, Resource alloc, Accounting, Protection. Booting: ROM BIOS/UEFI -> Bootstrap loader -> loads Kernel into RAM."
    },
    {
      "id": "plan-q22",
      "order": 4,
      "tier": "priority",
      "q": "Q22 (8M)",
      "unit": 2,
      "topic": "5-State Process Diagram + PCB + Context Switch (a) & Peterson's Solution / Multithreading Models (b)",
      "marks": 8,
      "estMinutes": 50,
      "learningCurve": "Medium",
      "pred": "82%",
      "defaultEnabled": true,
      "why": "5 of 6 papers tested Process States / PCB / Context Switch. Drawing neat diagrams gets easy 7-8/8.",
      "howToStudy": "Watch Neso #18, #20 & 4G #6 (25m total). Practice drawing the 5-state + PCB diagram from Visual Lab.",
      "expectedQ": "Draw 5-state diagram, list PCB fields, compare Process vs Program, or compare Many-to-One/One-to-One/Many-to-Many.",
      "practicePyq": "May 2025 Q22a: Explain PCB & its key attributes. (OR) Q22b: Critical-Section Problem & Peterson's Solution.",
      "practiceAns": "PCB fields: State, PID, PC, Registers, Scheduling info, Memory info, Accounting, I/O status. Peterson's uses flag[2] + turn for 2 processes satisfying Mutual Exclusion, Progress, Bounded Waiting."
    },
    {
      "id": "plan-q24",
      "order": 5,
      "tier": "priority",
      "q": "Q24 (8M)",
      "unit": 4,
      "topic": "First/Best/Worst Fit Memory Allocation (a) & Paging vs Segmentation (LDT/GDT) (b)",
      "marks": 8,
      "estMinutes": 45,
      "learningCurve": "Medium",
      "pred": "74%",
      "defaultEnabled": true,
      "why": "Q27 prep already covers Disk & Page Replacement if they appear in Q24; adding Fit + Paging covers the rest.",
      "howToStudy": "Watch 4G #10 & #9 (21m). Run Nov24 Q24a in the Memory Fit simulator in Visual Lab.",
      "expectedQ": "Allocate processes into holes using Best Fit vs Worst Fit & compare fragmentation, OR compare Paging vs Segmentation.",
      "practicePyq": "Nov 2024 Q24a: Holes=[720,112,345,412,505,245,600], Processes=[330,98,350,500,580,680]. Compare Best vs Worst Fit.",
      "practiceAns": "Best Fit places 330->345(15), 98->112(14), 350->412(62), 500->505(5), 580->600(20), 680->720(40) = ALL 6 allocated! Worst Fit fails to allocate 580 or 680."
    },
    {
      "id": "plan-q23",
      "order": 6,
      "tier": "priority",
      "q": "Q23 (8M)",
      "unit": 3,
      "topic": "Deadlock 4 Necessary Conditions & Prevention (b) + CPU Scheduling Gantt Chart (FCFS/SJF/Priority/RR) (a)",
      "marks": 8,
      "estMinutes": 55,
      "learningCurve": "Medium",
      "pred": "76%",
      "defaultEnabled": true,
      "why": "5 of 6 papers tested CPU Scheduling; Deadlock theory covered (b) in May/Jul/Nov 2025.",
      "howToStudy": "Watch 4G #21, #23 & #5 (39m). Step through Nov25 Q23a in CPU Scheduling simulator.",
      "expectedQ": "Draw Gantt chart + compute Avg WT/TAT for FCFS/SJF/Priority/RR, OR explain 4 deadlock conditions & prevention.",
      "practicePyq": "Nov 2025 Q23a: P1(24,prio3), P2(3,prio1), P3(3,prio4), P4(4,prio2), AT=0. Compare FCFS, SJF, Priority.",
      "practiceAns": "FCFS Avg WT=(0+24+27+30)/4=20.25 | SJF (P2,P3,P4,P1) Avg WT=(0+3+6+10)/4=4.75 | Priority (P2,P4,P1,P3) Avg WT=(0+3+7+31)/4=10.25."
    },
    {
      "id": "plan-mcq",
      "order": 7,
      "tier": "priority",
      "q": "Q1-Q20 (20M)",
      "unit": 0,
      "topic": "All 80 Part A MCQs from 21CSC202J (Nov24, May25, Jul25, Nov25)",
      "marks": 20,
      "estMinutes": 45,
      "learningCurve": "Easy",
      "pred": "High Repeat",
      "defaultEnabled": true,
      "why": "20 guaranteed marks. Core questions repeat: fork() 2^n, Peterson=2, Belady=FIFO, Least Privilege, Worst Fit.",
      "howToStudy": "Open the All MCQs tab -> filter '21CSC202J Only' -> turn on Quiz Mode and clear any wrong answers with Retry Wrong.",
      "expectedQ": "4 MCQs per unit in exact order: Q1-4 U1, Q5-8 U2, Q9-12 U3, Q13-16 U4, Q17-20 U5.",
      "practicePyq": "Practice all 80 21CSC202J MCQs in Quiz Mode until score >= 72/80.",
      "practiceAns": "Check every wrong answer's 'Why' box immediately before retrying."
    },
    {
      "id": "plan-bankers",
      "order": 8,
      "tier": "optional",
      "q": "Q26 Opt (15M)",
      "unit": 3,
      "topic": "Banker's Algorithm (Need Matrix, Safe Sequence, Resource Request)",
      "marks": 15,
      "estMinutes": 35,
      "learningCurve": "Hard",
      "pred": "49%",
      "defaultEnabled": false,
      "why": "Optional backup for Part C (in case you want Q26 as backup or aim for 72/75 O grade).",
      "howToStudy": "Watch 4G #7 (20m) and run Nov24 Q27 in the Visual Lab Banker's simulator.",
      "expectedQ": "Compute Need = Max - Alloc, find Safe Sequence, and test if request P1(1,0,2) can be granted.",
      "practicePyq": "Nov 2025 Q26: Standard 5-process, 3-resource (A,B,C) Banker's with Available=(3,3,2).",
      "practiceAns": "Safe sequence: <P1, P3, P4, P0, P2>. Request P1(1,0,2) <= Need(1,2,2) and <= Avail(3,3,2) -> Grantable!"
    },
    {
      "id": "plan-rag",
      "order": 9,
      "tier": "optional",
      "q": "Q26 Opt (15M)",
      "unit": 3,
      "topic": "Resource Allocation Graph (RAG) Matrix Conversion & Deadlock Detection",
      "marks": 15,
      "estMinutes": 25,
      "learningCurve": "Medium",
      "pred": "31%",
      "defaultEnabled": false,
      "why": "Optional backup — appeared once in Jul 2025 Q26.",
      "howToStudy": "Inspect the Jul 2025 Q26 RAG diagram in Visual Lab Revision SVGs.",
      "expectedQ": "Convert RAG edges to Alloc/Request matrices and detect which processes are deadlocked.",
      "practicePyq": "Jul 2025 Q26: 5 processes, 4 resources. Convert to matrix & run detection.",
      "practiceAns": "Deadlocked processes cannot finish because their Request exceeds Work even after all non-blocked processes release."
    },
    {
      "id": "plan-rtos",
      "order": 10,
      "tier": "optional",
      "q": "Q23 Opt (8M)",
      "unit": 3,
      "topic": "Real-Time Scheduling (RMS & EDF) + Dining Philosophers",
      "marks": 8,
      "estMinutes": 25,
      "learningCurve": "Hard",
      "pred": "33%",
      "defaultEnabled": false,
      "why": "Optional — covered by Deadlock OR in Q23.",
      "howToStudy": "Read the Learn Fast summary for RMS (static priority = 1/period) vs EDF (dynamic priority = earliest deadline).",
      "expectedQ": "Compare soft vs hard real-time systems and RMS vs EDF.",
      "practicePyq": "May 2025 Q23a: Explain Real-Time CPU scheduling challenges.",
      "practiceAns": "Must bound interrupt latency & dispatch latency; priority inversion fixed by priority inheritance."
    }
  ],
  "diskPresets": [
    {
      "id": "nov24q26",
      "label": "Nov 2024 Q26",
      "queue": [
        45,
        21,
        67,
        90,
        4,
        50,
        89,
        52,
        61,
        87,
        25
      ],
      "head": 50,
      "totalCylinders": 100
    },
    {
      "id": "may25q27",
      "label": "May 2025 Q27",
      "queue": [
        50,
        120,
        30,
        180,
        70
      ],
      "head": 100,
      "totalCylinders": 200
    },
    {
      "id": "jul25q27",
      "label": "Jul 2025 Q27",
      "queue": [
        93,
        183,
        37,
        122,
        14,
        124,
        65,
        67
      ],
      "head": 53,
      "totalCylinders": 200
    },
    {
      "id": "nov25q24a",
      "label": "Nov 2025 Q24a",
      "queue": [
        98,
        183,
        37,
        122,
        14,
        124,
        65,
        67
      ],
      "head": 53,
      "totalCylinders": 200
    }
  ],
  "cpuPresets": [
    {
      "id": "nov25q23a",
      "label": "Nov 2025 Q23a",
      "processes": [
        {
          "name": "P1",
          "at": 0,
          "bt": 24,
          "priority": 3
        },
        {
          "name": "P2",
          "at": 0,
          "bt": 3,
          "priority": 1
        },
        {
          "name": "P3",
          "at": 0,
          "bt": 3,
          "priority": 4
        },
        {
          "name": "P4",
          "at": 0,
          "bt": 4,
          "priority": 2
        }
      ],
      "quantum": 4
    },
    {
      "id": "may25q26",
      "label": "May 2025 Q26",
      "processes": [
        {
          "name": "P1",
          "at": 0,
          "bt": 40,
          "priority": 2
        },
        {
          "name": "P2",
          "at": 15,
          "bt": 55,
          "priority": 4
        },
        {
          "name": "P3",
          "at": 15,
          "bt": 35,
          "priority": 1
        },
        {
          "name": "P4",
          "at": 35,
          "bt": 10,
          "priority": 3
        }
      ],
      "quantum": 5
    },
    {
      "id": "nov24q23a",
      "label": "Nov 2024 Q23a",
      "processes": [
        {
          "name": "A",
          "at": 1,
          "bt": 7,
          "priority": 2
        },
        {
          "name": "B",
          "at": 3,
          "bt": 6,
          "priority": 1
        },
        {
          "name": "C",
          "at": 4,
          "bt": 12,
          "priority": 4
        },
        {
          "name": "D",
          "at": 6,
          "bt": 14,
          "priority": 5
        },
        {
          "name": "E",
          "at": 8,
          "bt": 5,
          "priority": 3
        }
      ],
      "quantum": 4
    }
  ],
  "pagePresets": [
    {
      "id": "nov25q27",
      "label": "Nov 2025 Q27",
      "frames": 3,
      "algorithm": "FIFO",
      "refString": [
        7,
        0,
        1,
        2,
        0,
        3,
        0,
        4,
        2,
        3,
        0,
        3,
        2,
        1,
        2,
        0,
        1,
        7,
        0,
        1
      ]
    },
    {
      "id": "nov24q24b",
      "label": "Nov 2024 Q24b",
      "frames": 4,
      "algorithm": "LRU",
      "refString": [
        1,
        2,
        3,
        4,
        5,
        3,
        4,
        1,
        6,
        7,
        8,
        9,
        7,
        8,
        9,
        5,
        4,
        5,
        4,
        2
      ]
    },
    {
      "id": "may23q31b",
      "label": "May 2023 Q31b",
      "frames": 4,
      "algorithm": "Optimal",
      "refString": [
        1,
        2,
        3,
        4,
        5,
        3,
        4,
        1,
        6,
        7,
        8,
        7,
        8,
        9,
        7,
        8,
        9,
        5,
        4,
        5,
        4,
        2
      ]
    }
  ],
  "memPresets": [
    {
      "id": "nov24q24a",
      "label": "Nov 2024 Q24a",
      "holes": [
        720,
        112,
        345,
        412,
        505,
        245,
        600
      ],
      "processes": [
        330,
        98,
        350,
        500,
        580,
        680
      ]
    },
    {
      "id": "jun23",
      "label": "Standard Textbook Example",
      "holes": [
        100,
        500,
        200,
        300,
        600
      ],
      "processes": [
        212,
        417,
        112,
        426
      ]
    }
  ],
  "bankersPresets": [
    {
      "id": "nov25q26",
      "label": "Nov 2025 Q26 (Optional Backup)",
      "note": "Banker's Algorithm — Safe Sequence Check",
      "processes": [
        "P0",
        "P1",
        "P2",
        "P3",
        "P4"
      ],
      "resources": [
        "A",
        "B",
        "C"
      ],
      "allocation": [
        [
          0,
          1,
          0
        ],
        [
          2,
          0,
          0
        ],
        [
          3,
          0,
          2
        ],
        [
          2,
          1,
          1
        ],
        [
          0,
          0,
          2
        ]
      ],
      "max": [
        [
          7,
          5,
          3
        ],
        [
          3,
          2,
          2
        ],
        [
          9,
          0,
          2
        ],
        [
          2,
          2,
          2
        ],
        [
          4,
          3,
          3
        ]
      ],
      "available": [
        3,
        3,
        2
      ]
    },
    {
      "id": "nov24q27",
      "label": "Nov 2024 Q27 (Optional Backup)",
      "note": "4 Resources A, B, C, D",
      "processes": [
        "T0",
        "T1",
        "T2",
        "T3",
        "T4"
      ],
      "resources": [
        "A",
        "B",
        "C",
        "D"
      ],
      "allocation": [
        [
          0,
          0,
          1,
          2
        ],
        [
          1,
          0,
          0,
          0
        ],
        [
          1,
          3,
          5,
          4
        ],
        [
          0,
          6,
          3,
          2
        ],
        [
          0,
          0,
          1,
          4
        ]
      ],
      "max": [
        [
          0,
          0,
          1,
          2
        ],
        [
          1,
          7,
          5,
          0
        ],
        [
          2,
          3,
          5,
          6
        ],
        [
          0,
          6,
          5,
          2
        ],
        [
          0,
          6,
          5,
          6
        ]
      ],
      "available": [
        1,
        5,
        2,
        0
      ]
    }
  ],
  "ragDiagram": {
    "sourceId": "Jul25-Q26",
    "processes": [
      "P1",
      "P2",
      "P3",
      "P4",
      "P5"
    ],
    "resources": [
      {
        "id": "R1",
        "instances": 3,
        "dotsDescription": "3 dots inside box: 1 top dot (allocated to P1), 1 bottom-left dot (free), 1 bottom-right dot (free)"
      },
      {
        "id": "R2",
        "instances": 2,
        "dotsDescription": "2 dots inside box: 1 top-right dot (allocated to P2), 1 bottom-left dot (allocated to P4)"
      },
      {
        "id": "R3",
        "instances": 1,
        "dotsDescription": "1 dot inside box: 1 center dot (allocated to P3)"
      },
      {
        "id": "R4",
        "instances": 2,
        "dotsDescription": "2 dots inside box: 1 top-left dot (allocated to P4), 1 bottom-right dot (allocated to P5)"
      }
    ],
    "total": [
      3,
      2,
      1,
      2
    ],
    "allocationEdges": [
      {
        "from": "R1",
        "dot": "top",
        "to": "P1"
      },
      {
        "from": "R2",
        "dot": "top-right",
        "to": "P2"
      },
      {
        "from": "R2",
        "dot": "bottom-left",
        "to": "P4"
      },
      {
        "from": "R3",
        "dot": "center",
        "to": "P3"
      },
      {
        "from": "R4",
        "dot": "top-left",
        "to": "P4"
      },
      {
        "from": "R4",
        "dot": "bottom-right",
        "to": "P5"
      }
    ],
    "requestEdges": [
      {
        "from": "P1",
        "to": "R2"
      },
      {
        "from": "P2",
        "to": "R3"
      },
      {
        "from": "P3",
        "to": "R4"
      },
      {
        "from": "P4",
        "to": "R1"
      }
    ],
    "allocationMatrix": [
      [
        1,
        0,
        0,
        0
      ],
      [
        0,
        1,
        0,
        0
      ],
      [
        0,
        0,
        1,
        0
      ],
      [
        0,
        1,
        0,
        1
      ],
      [
        0,
        0,
        0,
        1
      ]
    ],
    "requestMatrix": [
      [
        0,
        1,
        0,
        0
      ],
      [
        0,
        0,
        1,
        0
      ],
      [
        0,
        0,
        0,
        1
      ],
      [
        1,
        0,
        0,
        0
      ],
      [
        0,
        0,
        0,
        0
      ]
    ],
    "availableVector": [
      2,
      0,
      0,
      0
    ],
    "steps": [
      {
        "step": 1,
        "process": "P5",
        "workBefore": [
          2,
          0,
          0,
          0
        ],
        "requestRow": [
          0,
          0,
          0,
          0
        ],
        "allocationReleased": [
          0,
          0,
          0,
          1
        ],
        "workAfter": [
          2,
          0,
          0,
          1
        ],
        "finish": [
          false,
          false,
          false,
          false,
          true
        ],
        "edgesAdded": [],
        "edgesRemoved": [
          "R4->P5"
        ],
        "description": "P5 has Request [0,0,0,0] <= Work [2,0,0,0]. P5 executes to completion and releases its 1 instance of R4 (remove edge R4->P5). Work becomes [2,0,0,1]."
      },
      {
        "step": 2,
        "process": "P4",
        "workBefore": [
          2,
          0,
          0,
          1
        ],
        "requestRow": [
          1,
          0,
          0,
          0
        ],
        "allocationReleased": [
          0,
          1,
          0,
          1
        ],
        "workAfter": [
          2,
          1,
          0,
          2
        ],
        "finish": [
          false,
          false,
          false,
          true,
          true
        ],
        "edgesAdded": [
          "R1->P4 (transient claim grant)"
        ],
        "edgesRemoved": [
          "P4->R1",
          "R1->P4",
          "R2->P4",
          "R4->P4"
        ],
        "description": "P4 has Request [1,0,0,0] <= Work [2,0,0,1]. Grant 1 free R1 instance to P4 (convert P4->R1 to R1->P4), then P4 finishes and releases all held edges (R1->P4, R2->P4, R4->P4). Work becomes [2,1,0,2]."
      },
      {
        "step": 3,
        "process": "P3",
        "workBefore": [
          2,
          1,
          0,
          2
        ],
        "requestRow": [
          0,
          0,
          0,
          1
        ],
        "allocationReleased": [
          0,
          0,
          1,
          0
        ],
        "workAfter": [
          2,
          1,
          1,
          2
        ],
        "finish": [
          false,
          false,
          true,
          true,
          true
        ],
        "edgesAdded": [
          "R4->P3 (transient claim grant)"
        ],
        "edgesRemoved": [
          "P3->R4",
          "R4->P3",
          "R3->P3"
        ],
        "description": "P3 has Request [0,0,0,1] <= Work [2,1,0,2]. Grant 1 R4 instance to P3 (convert P3->R4 to R4->P3), then P3 finishes and releases R3 and R4. Work becomes [2,1,1,2]."
      },
      {
        "step": 4,
        "process": "P2",
        "workBefore": [
          2,
          1,
          1,
          2
        ],
        "requestRow": [
          0,
          0,
          1,
          0
        ],
        "allocationReleased": [
          0,
          1,
          0,
          0
        ],
        "workAfter": [
          2,
          2,
          1,
          2
        ],
        "finish": [
          false,
          true,
          true,
          true,
          true
        ],
        "edgesAdded": [
          "R3->P2 (transient claim grant)"
        ],
        "edgesRemoved": [
          "P2->R3",
          "R3->P2",
          "R2->P2"
        ],
        "description": "P2 has Request [0,0,1,0] <= Work [2,1,1,2]. Grant R3 to P2 (convert P2->R3 to R3->P2), then P2 finishes and releases R2 and R3. Work becomes [2,2,1,2]."
      },
      {
        "step": 5,
        "process": "P1",
        "workBefore": [
          2,
          2,
          1,
          2
        ],
        "requestRow": [
          0,
          1,
          0,
          0
        ],
        "allocationReleased": [
          1,
          0,
          0,
          0
        ],
        "workAfter": [
          3,
          2,
          1,
          2
        ],
        "finish": [
          true,
          true,
          true,
          true,
          true
        ],
        "edgesAdded": [
          "R2->P1 (transient claim grant)"
        ],
        "edgesRemoved": [
          "P1->R2",
          "R2->P1",
          "R1->P1"
        ],
        "description": "P1 has Request [0,1,0,0] <= Work [2,2,1,2]. Grant 1 R2 instance to P1 (convert P1->R2 to R2->P1), then P1 finishes and releases R1 and R2. Work returns to Total [3,2,1,2]."
      }
    ],
    "isDeadlock": false,
    "deadlockedProcesses": [],
    "safeSequences": [
      [
        "P5",
        "P4",
        "P3",
        "P2",
        "P1"
      ],
      [
        "P4",
        "P5",
        "P3",
        "P2",
        "P1"
      ],
      [
        "P4",
        "P3",
        "P2",
        "P1",
        "P5"
      ]
    ],
    "validFinishOrders": [
      [
        "P5",
        "P4",
        "P3",
        "P2",
        "P1"
      ],
      [
        "P4",
        "P5",
        "P3",
        "P2",
        "P1"
      ],
      [
        "P4",
        "P3",
        "P2",
        "P1",
        "P5"
      ]
    ],
    "note": "Cycle P1->R2->P2->R3->P3->R4->P4->R1->P1 exists in the graph, but because R1 (3), R2 (2), and R4 (2) are multi-instance resources, a cycle is necessary but not sufficient for deadlock; the graph reduces completely with zero deadlocked processes. Source paper misprints CO=1 in the margin for this Unit 3 question."
  },
  "gradeInfo": {
    "internal": 53.0,
    "internalMax": 60,
    "externalMax": 75,
    "externalConverted": 40,
    "oGradeExternal": 72,
    "oGradeTotal": 91
  }
};
