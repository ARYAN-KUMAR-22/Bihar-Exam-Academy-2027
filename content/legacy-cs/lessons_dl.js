/* Imported from STET-TRE CS Roadmap (sources/stet-tre-cs-roadmap-2027/src/lessons_dl.js). Short 'quick notes' lessons, AI-written practice. */
// Lessons: Digital Logic and Number Systems (weeks 3-5).

L("DL.1.1",{e:["A number system is defined by its **base** (radix): binary uses 2 digits (0, 1), octal 8 (0-7), decimal 10 (0-9), hexadecimal 16 (0-9 and A-F, where A = 10 … F = 15).","Every digit has a **positional value**: digit × base^position, counting positions from 0 at the right of the point (negative positions after the point). Add these up to get the decimal value.","One octal digit equals exactly 3 bits and one hex digit equals exactly 4 bits, which makes conversion between them and binary easy. The largest n-digit number in base b is bⁿ − 1."],
x:"(725)₈ = 7×64 + 2×8 + 5×1 = 448 + 16 + 5 = 469\n(1011)₂ = 8 + 0 + 2 + 1 = 11\n(2F)₁₆ = 2×16 + 15 = 47\n(10.1)₂ = 2 + 0 + 0.5 = 2.5\nLargest 3-digit octal = 777₈ = 8³ − 1 = 511",
tr:["Octal has no digits 8 or 9; binary has only 0 and 1.","Positions start at 0, not 1, at the right of the point.","Hex digits A-F stand for 10-15."],
q:[["The base of hexadecimal is",["8","10","16","2"],2,"Sixteen symbols, 0-9 and A-F."],
["(1011)₂ in decimal is",["9","11","13","10"],1,"8 + 2 + 1 = 11."],
["Which is NOT a valid octal number?",["157","270","389","600"],2,"Octal digits go only up to 7."],
["(2F)₁₆ in decimal is",["32","45","47","215"],2,"2×16 + 15 = 47."],
["The largest 3-digit octal number in decimal is",["511","777","512","343"],0,"8³ − 1 = 511."]]});

L("DL.1.2",{e:["**Decimal to base b (whole part):** divide by b again and again, write the remainders, and read them from bottom to top. **Fraction part:** multiply by b again and again, write the whole-number parts, and read them from top to bottom.","**Binary to octal:** group bits in 3s starting from the point (left for the whole part, right for the fraction), padding with zeros. **Binary to hex:** group in 4s the same way. Reverse the process to go back.","**Octal ↔ hex:** go through binary. Always check your answer by converting back to decimal."],
x:"45 to binary:\n45÷2 = 22 r1, 22÷2 = 11 r0, 11÷2 = 5 r1, 5÷2 = 2 r1, 2÷2 = 1 r0, 1÷2 = 0 r1\nRead up → 101101 (check: 32+8+4+1 = 45)\n0.625: ×2 = 1.25 → 1, 0.25×2 = 0.5 → 0, 0.5×2 = 1.0 → 1 → .101\nSo 45.625 = 101101.101₂ = 55.5₈ (101 101 . 101) = 2D.A₁₆ (0010 1101 . 1010)\n\n(3A7)₁₆ = 0011 1010 0111 → regroup in 3s: 001 110 100 111 = (1647)₈\nCheck: 3A7₁₆ = 935 and 1647₈ = 512+384+32+7 = 935 ✓",
tr:["Remainders are read bottom to top; fraction digits top to bottom.","Group bits from the point outwards, not from the left end.","Some fractions, like 0.1, never end in binary; stop after the digits you need."],
q:[["(25)₁₀ in binary is",["11001","10101","11010","10011"],0,"16 + 8 + 1 = 25."],
["(0.75)₁₀ in binary is",["0.01","0.11","0.101","0.111"],1,"0.75×2 = 1.5 → 1; 0.5×2 = 1.0 → 1."],
["(110101)₂ in hexadecimal is",["65","D1","53","35"],3,"0011 0101 = 3 5."],
["(57)₈ in binary is",["111101","100111","101111","110111"],2,"5 = 101, 7 = 111."],
["(1F)₁₆ in octal is",["37","31","17","77"],0,"1F = 31 = 3×8 + 7."]]});

L("DL.1.3",{e:["**Addition rules:** 0+0 = 0, 0+1 = 1, 1+1 = 10 (write 0, carry 1), 1+1+1 = 11 (write 1, carry 1).","**Subtraction rules:** 0−0 = 0, 1−0 = 1, 1−1 = 0, 0−1 = 1 with a borrow of 1 from the next column (because 10 − 1 = 1).","**Multiplication** is shift-and-add: multiply by each bit (0 or the number itself), shift left for each place, and add. **Division** is long division, just like decimal, but each quotient digit is 0 or 1."],
x:"1011 + 0110 = 10001 (11 + 6 = 17)\n1100 − 0101 = 0111 (12 − 5 = 7)\n101 × 11 = 101 + 1010 = 1111 (5 × 3 = 15)\n1111 ÷ 101 = 11 (15 ÷ 5 = 3)",
tr:["1 + 1 is 10, not 2; 1 + 1 + 1 is 11.","A borrow changes the next column's 1 into 0 (or a run of 0s into 1s).","Always check by converting to decimal."],
q:[["1101 + 1011 =",["10110","11000","11100","10100"],1,"13 + 11 = 24 = 11000."],
["1 + 1 + 1 in binary is",["11","10","111","1"],0,"Three is 11."],
["10000 − 1 =",["1110","1111","111","10001"],1,"16 − 1 = 15 = 1111."],
["110 × 101 =",["11010","10110","11001","11110"],3,"6 × 5 = 30 = 11110."],
["1100 ÷ 100 =",["101","110","11","10"],2,"12 ÷ 4 = 3 = 11."]]});

L("DL.1.4",{e:["**Sign-magnitude:** the leftmost bit (MSB) is the sign (0 positive, 1 negative) and the rest is the size. **1's complement:** a negative number is made by flipping every bit of the positive number. Both have two zeros (+0 and −0), and the n-bit range is −(2ⁿ⁻¹ − 1) to +(2ⁿ⁻¹ − 1).","**2's complement:** take the 1's complement and add 1. It has only one zero, and the n-bit range is −2ⁿ⁻¹ to +(2ⁿ⁻¹ − 1), for example −128 to +127 in 8 bits. Computers use it because subtraction becomes addition: A − B = A + (2's complement of B), and any final carry out of the MSB is dropped.","To read a 2's complement number whose MSB is 1, take its 2's complement again and put a minus sign in front."],
x:"−5 in 8 bits (+5 = 00000101):\nSign-magnitude: 10000101\n1's complement: 11111010\n2's complement: 11111011\n\n7 − 5 = 00000111 + 11111011 = 1 00000010 → drop the carry → 00000010 = 2 ✓\n11110110 → 2's complement = 00001010 = 10, so the value is −10",
tr:["Only 2's complement has a single zero and the extra negative value (−128 in 8 bits).","In 2's complement subtraction the end carry is dropped; in 1's complement it is added back (end-around carry).","11111111 is −1 in 2's complement but −0 in 1's complement."],
q:[["The range of 8-bit 2's complement is",["−127 to +127","−128 to +127","−128 to +128","0 to 255"],1,"−2⁷ to 2⁷ − 1."],
["Which system has only one zero?",["Sign-magnitude","1's complement","2's complement","All of them"],2,"The others have +0 and −0."],
["The 2's complement of 0110 (4 bits) is",["1010","1001","1100","0101"],0,"Flip to 1001, add 1 → 1010."],
["11111111 in 8-bit 2's complement equals",["−0","255","−127","−1"],3,"Its 2's complement is 00000001."],
["The range of n-bit sign-magnitude is",["−2ⁿ⁻¹ to 2ⁿ⁻¹ − 1","−(2ⁿ⁻¹ − 1) to +(2ⁿ⁻¹ − 1)","0 to 2ⁿ − 1","−2ⁿ to 2ⁿ"],1,"One bit goes to the sign and zero appears twice."]]});

L("DL.1.5",{e:["Floating point stores a number like scientific notation: value = (−1)^S × 1.M × 2^(E − bias). S is the sign bit, M the fraction (mantissa) after the hidden leading 1, and E the stored exponent.","**IEEE 754 single precision (32 bits):** 1 sign bit, 8 exponent bits (bias 127), 23 fraction bits. **Double precision (64 bits):** 1 sign bit, 11 exponent bits (bias 1023), 52 fraction bits. Numbers are normalised so the leading 1 is not stored (the hidden bit).","**Special values:** exponent all 0s with fraction 0 → zero (+0 or −0); exponent all 1s with fraction 0 → infinity; exponent all 1s with fraction not 0 → NaN (not a number); exponent all 0s with fraction not 0 → denormal (very small) numbers."],
x:"−6.5 in single precision:\n6.5 = 110.1₂ = 1.101 × 2²\nS = 1, E = 2 + 127 = 129 = 10000001, M = 10100000000000000000000\nBits: 1 10000001 10100000000000000000000 = C0D00000 in hex",
tr:["Stored exponent = real exponent + bias.","Single has 23 fraction bits; with the hidden bit the precision is 24 bits.","Exponent all 1s means infinity or NaN, never an ordinary number."],
q:[["How many exponent bits are in single precision?",["11","8","23","7"],1,"1 + 8 + 23 = 32."],
["The bias in single precision is",["128","1023","127","255"],2,"2⁷ − 1 = 127."],
["How many fraction (mantissa) bits are in double precision?",["52","53","23","11"],0,"1 + 11 + 52 = 64."],
["Exponent all 1s with fraction 0 represents",["Zero","NaN","Infinity","A denormal number"],2,"NaN has a non-zero fraction."],
["The stored exponent of 1.0 × 2³ in single precision is",["130","3","127","124"],0,"3 + 127 = 130."]]});

L("DL.2.1",{e:["**BCD (8421 code):** each decimal digit is written separately as 4 bits. The groups 1010 to 1111 are invalid in BCD. **Excess-3:** add 3 (0011) to each BCD digit. It is **self-complementing**: flipping its bits gives the 9's complement.","**Gray code:** only one bit changes between consecutive numbers. It is unweighted and is used in K-maps, rotary encoders and to reduce errors when values change.","**Binary → Gray:** keep the MSB; each next Gray bit = XOR of that binary bit and the one to its left. **Gray → binary:** keep the MSB; each next binary bit = previous binary bit XOR the current Gray bit."],
x:"(59)₁₀ in BCD = 0101 1001 (binary 59 is 111011, which is different)\n(47)₁₀ in Excess-3: 4+3 = 7 → 0111, 7+3 = 10 → 1010 → 0111 1010\nBinary 1011 → Gray: 1, 1⊕0 = 1, 0⊕1 = 1, 1⊕1 = 0 → 1110\nGray 1101 → binary: 1, 1⊕1 = 0, 0⊕0 = 0, 0⊕1 = 1 → 1001",
tr:["BCD of a number is not the same as its binary value.","Excess-3 adds 3 to each digit, not to the whole number.","Gray to binary uses the previous binary bit, not the previous Gray bit."],
q:[["The BCD of 93 is",["1011101","1001 0011","1001 0110","0110 1100"],1,"9 = 1001, 3 = 0011."],
["The Excess-3 code of 6 is",["1001","0110","1000","0011"],0,"6 + 3 = 9 = 1001."],
["The Gray code of binary 0110 is",["0110","0111","0101","0100"],2,"0, 0⊕1 = 1, 1⊕1 = 0, 1⊕0 = 1."],
["Which code is self-complementing?",["BCD","Gray","ASCII","Excess-3"],3,"Inverting its bits gives the 9's complement."],
["Which is an invalid BCD group?",["1001","0111","1100","0000"],2,"BCD uses only 0000 to 1001."]]});

L("DL.2.2",{e:["**ASCII** uses 7 bits for 128 characters (0-127); extended ASCII uses 8 bits for 256. Key values: space = 32, '0' = 48, 'A' = 65, 'a' = 97. Upper and lower case letters differ by 32.","**ISCII** (Indian Script Code for Information Interchange) is an 8-bit code for Indian scripts such as Devanagari, set by the Bureau of Indian Standards. **EBCDIC** is an 8-bit code used mainly on IBM mainframes.","**Unicode** gives every character in every script one number (code point), for example U+0905 for अ. **UTF-8** stores it in 1 to 4 bytes, uses 1 byte for ASCII characters (so old ASCII text is valid UTF-8) and is the usual choice on the web. **UTF-16** uses 2 or 4 bytes; **UTF-32** always uses 4."],
x:"'A' = 65 → 'a' = 65 + 32 = 97\n'D' = 68 → 'd' = 100\n'7' = 48 + 7 = 55\nअ (U+0905) takes 3 bytes in UTF-8; 'A' takes 1 byte",
tr:["Standard ASCII has 128 codes (7 bits), not 256.","'0' is 48, not 0.","UTF-8 is variable length; UTF-32 is fixed."],
q:[["The ASCII value of 'A' is",["97","65","48","64"],1,"'a' is 97."],
["How many characters does standard ASCII have?",["256","127","128","512"],2,"7 bits give 128 codes."],
["Which code was designed for Indian scripts?",["ISCII","EBCDIC","BCD","Gray"],0,"Indian Script Code for Information Interchange."],
["UTF-8 stores an English letter in",["2 bytes","4 bytes","3 bytes","1 byte"],3,"ASCII characters stay 1 byte."],
["The ASCII value of 'd' is",["68","100","101","99"],1,"'a' = 97, so 'd' = 100."]]});

L("DL.2.3",{e:["A **parity bit** is added so the total number of 1s is even (even parity) or odd (odd parity). It can detect any single-bit error, but it cannot correct it, and it misses an even number of flipped bits.","**Hamming code** adds several parity bits at positions that are powers of 2 (1, 2, 4, 8 …). For m data bits you need the smallest r with 2^r ≥ m + r + 1. Parity bit p1 checks positions 1, 3, 5, 7 …; p2 checks 2, 3, 6, 7 …; p4 checks 4-7, 12-15 … (each checks positions whose binary number has that bit set).","At the receiver, recompute each check. Write the failed checks as a binary number (p4 p2 p1): that number is the **position of the wrong bit**, which can then be flipped back. Basic Hamming code corrects single-bit errors."],
x:"Data 1011, m = 4 → r = 3 (2³ = 8 ≥ 4 + 3 + 1)\nPositions 1-7: p1 p2 d3 p4 d5 d6 d7 with d3 d5 d6 d7 = 1 0 1 1\nEven parity: p1 (1,3,5,7) = 1+0+1 → 0; p2 (2,3,6,7) = 1+1+1 → 1; p4 (4,5,6,7) = 0+1+1 → 0\nCode word = 0110011\nIf bit 6 flips → 0110001: check1 OK (0), check2 fails (1), check4 fails (1) → 110 = 6 ✓",
tr:["Simple parity detects but never corrects.","Parity bits sit at powers of 2, not at the end.","Use 2^r ≥ m + r + 1, not 2^r ≥ m."],
q:[["The even parity bit for 1011001 is",["0","1","2","It cannot be added"],0,"There are four 1s already, which is even."],
["A single parity bit can",["Correct single-bit errors","Detect single-bit errors","Detect all 2-bit errors","Correct burst errors"],1,"It only detects an odd number of flips."],
["How many Hamming parity bits are needed for 4 data bits?",["3","2","4","5"],0,"2³ = 8 ≥ 4 + 3 + 1."],
["In Hamming code, parity bits are placed at positions",["All odd positions","The last positions","1, 2, 4, 8 and so on","Every third position"],2,"Powers of 2."],
["How many parity bits are needed for 7 data bits?",["3","4","5","7"],1,"r = 4: 16 ≥ 7 + 4 + 1; r = 3 fails since 8 < 11."]]});

L("DL.3.1",{e:["**AND** gives 1 only when all inputs are 1. **OR** gives 1 when any input is 1. **NOT** inverts its single input.","**NAND** (NOT-AND) gives 0 only when all inputs are 1. **NOR** (NOT-OR) gives 1 only when all inputs are 0. NAND and NOR are **universal gates**: any circuit can be built using only one of them.","**XOR** gives 1 when the inputs differ (for more inputs: when the number of 1s is odd). **XNOR** gives 1 when they are the same, so it is called the equality or coincidence gate. A truth table with n inputs has 2ⁿ rows."],
x:"A B | AND OR NAND NOR XOR XNOR\n0 0 |  0   0   1    1   0    1\n0 1 |  0   1   1    0   1    0\n1 0 |  0   1   1    0   1    0\n1 1 |  1   1   0    0   0    1",
tr:["XOR is 1 for different inputs; XNOR for equal inputs.","NOR is 1 only for all-zero input.","Universal gates are NAND and NOR, not AND and OR."],
q:[["Which are the universal gates?",["AND and OR","NAND and NOR","XOR and XNOR","NOT and AND"],1,"Each alone can build any logic."],
["Which gate gives 1 only when inputs differ?",["XNOR","AND","XOR","NOR"],2,"Exclusive OR."],
["How many rows does a truth table for 4 inputs have?",["16","8","4","32"],0,"2⁴ = 16."],
["The NOR output when A = 0 and B = 0 is",["0","1","Undefined","It depends on the clock"],1,"NOR is 1 only when every input is 0."],
["XNOR is also called the",["Inhibit gate","Buffer","Equality (coincidence) gate","Universal gate"],2,"It outputs 1 when inputs are equal."]]});

L("DL.3.2",{e:["Key laws (+ is OR, · is AND, ' is NOT): identity A + 0 = A, A·1 = A; null A + 1 = 1, A·0 = 0; idempotent A + A = A, A·A = A; complement A + A' = 1, A·A' = 0; involution (A')' = A; commutative, associative and distributive laws, including A + BC = (A + B)(A + C).","Very useful shortcuts: absorption A + AB = A and A(A + B) = A; also A + A'B = A + B. **De Morgan's theorems:** (A + B)' = A'·B' and (A·B)' = A' + B' (break the bar and change the sign).","**Duality:** swap + with · and 0 with 1 (leave variables and complements as they are). If an identity is true, its dual is also true. **Consensus:** AB + A'C + BC = AB + A'C."],
x:"Simplify Y = AB + AB' + A'B\nAB + AB' = A(B + B') = A\nY = A + A'B = A + B\nCheck with A = 0, B = 1: original 0 + 0 + 1 = 1, and A + B = 1 ✓\n\nDe Morgan: (A + B'C)' = A'·(B'C)' = A'(B + C')",
tr:["(AB)' is A' + B', not A'B'.","Duality does not complement the variables.","A + BC = (A + B)(A + C) works in Boolean algebra though it looks wrong in ordinary algebra."],
q:[["A + AB =",["B","A","AB","1"],1,"Absorption law."],
["By De Morgan, (AB)' =",["A'B'","AB'","A' + B'","A + B"],2,"Break the bar and change AND to OR."],
["A + A'B =",["A + B","AB","A'B","B"],0,"A standard simplification."],
["The dual of A + 0 = A is",["A·0 = 0","A + 1 = 1","A·1 = A","A' + 1 = A"],2,"Swap + with · and 0 with 1."],
["Simplify AB + AB'",["AB","B","1","A"],3,"A(B + B') = A·1 = A."]]});

L("DL.3.3",{e:["**SOP** (sum of products) is an OR of AND terms, such as AB + A'C. **POS** (product of sums) is an AND of OR terms, such as (A + B)(A' + C).","A **minterm** is an AND term with every variable once; it is 1 for exactly one input row. Write a variable plain if its bit is 1 and complemented if 0; m-number = the row's binary value. A **maxterm** is an OR term that is 0 for exactly one row; write a variable plain if its bit is 0 and complemented if 1.","**Canonical SOP** = Σm (rows where F = 1). **Canonical POS** = ΠM (rows where F = 0). The two index lists together cover every row. With n variables there are 2^(2ⁿ) different Boolean functions."],
x:"F(A,B,C) is 1 for rows 1, 3, 6, 7:\nF = Σm(1,3,6,7) = A'B'C + A'BC + ABC' + ABC\nF = ΠM(0,2,4,5)\nm5 (101) = AB'C ; M5 (101) = A' + B + C'",
tr:["Minterm: 0 → complemented. Maxterm: 0 → plain. They are opposite.","ΠM uses the rows Σm leaves out.","2 variables give 16 possible functions, not 4."],
q:[["Minterm m3 for variables A, B, C is",["A'BC","AB'C'","A + B' + C'","ABC'"],0,"3 = 011."],
["Maxterm M6 for A, B, C is",["ABC'","A' + B' + C","A + B + C'","A'B'C"],1,"6 = 110; 1 → complemented, 0 → plain."],
["If F = Σm(0,1,4) in 3 variables, then F = ΠM of",["(0,1,4)","(2,3,5,6,7)","(1,3,5,7)","(2,3,5,7)"],1,"The remaining rows."],
["A·B + C is in",["SOP form","POS form","Canonical POS form","Neither"],0,"OR of AND terms (C is a one-literal product)."],
["How many different Boolean functions of 2 variables are there?",["4","8","16","256"],2,"2^(2²) = 16."]]});

L("DL.3.4",{e:["A **Karnaugh map** places truth-table cells so that neighbours differ in only one variable, using Gray order 00, 01, 11, 10 along each side. A 2-variable map has 4 cells, 3 variables 8, 4 variables 16.","Group the 1s in rectangles of 1, 2, 4, 8 or 16 cells (powers of 2), as large as possible and as few as possible. Groups may overlap and wrap around the edges (the corners of a 4-variable map are neighbours). A group of 2^k cells removes k variables: inside a group, drop any variable that changes.","**Don't care** cells (X) may be counted as 1 if that makes a bigger group, otherwise ignored. A **prime implicant** is a group that cannot grow larger; an **essential** prime implicant covers some 1 that no other group covers. For POS, group the 0s instead."],
x:"F(A,B,C) = Σm(0,2,4,5,6)\n        BC: 00 01 11 10\nA = 0:       1  0  0  1\nA = 1:       1  1  0  1\nQuad of the C = 0 cells (m0, m2, m4, m6) → C'\nPair m4, m5 → AB'\nF = C' + AB'\n\nWith don't cares: F = Σm(1,3,7) + d(5) → the C = 1 column becomes a quad → F = C",
tr:["Order is 00, 01, 11, 10, not 00, 01, 10, 11.","Group sizes must be powers of 2; 3 or 6 cells is not allowed.","Never use a don't care if it makes the answer longer."],
q:[["The order of variable values along a K-map side is",["00, 01, 10, 11","00, 01, 11, 10","00, 11, 01, 10","11, 10, 01, 00"],1,"Gray order, so neighbours differ by one bit."],
["A group of 4 cells in a 4-variable K-map removes how many variables?",["2","1","3","4"],0,"4 = 2², so 2 variables drop out."],
["A don't-care cell",["Must be taken as 1","Must be taken as 0","May be taken as 1 or 0, whichever helps","Must be grouped alone"],2,"Use it only when it simplifies."],
["Simplify F(A,B) = Σm(1,2,3)",["A ⊕ B","AB","A'B","A + B"],3,"Only m0 is 0, so F = A + B."],
["Which group size is NOT allowed in a K-map?",["2","4","6","8"],2,"Only powers of 2 are allowed."]]});

L("DL.3.5",{e:["**With NAND only:** NOT = NAND with both inputs joined. AND = NAND followed by a NAND-NOT (2 gates). OR = NAND of the two inverted inputs, since (A'·B')' = A + B (3 gates).","**With NOR only:** NOT = NOR with inputs joined. OR = NOR followed by a NOR-NOT (2 gates). AND = NOR of the inverted inputs, since (A' + B')' = AB (3 gates).","A two-level **SOP** expression maps straight onto **NAND-NAND**, and a two-level **POS** expression onto **NOR-NOR**, by De Morgan's theorem."],
x:"F = AB + CD with NAND only:\nN1 = (AB)', N2 = (CD)', F = (N1·N2)' = AB + CD → 3 NAND gates\n\nMinimum gates needed:\nGate  NAND  NOR\nNOT    1     1\nAND    2     3\nOR     3     2\nNAND   1     4\nNOR    4     1\nXOR    4     5\nXNOR   5     4",
tr:["NAND makes AND in 2 gates but OR in 3; for NOR it is the reverse.","XOR needs 4 NAND gates but 5 NOR gates.","SOP → NAND-NAND; POS → NOR-NOR."],
q:[["Minimum NAND gates needed for an OR gate",["1","2","3","4"],2,"Invert both inputs, then NAND."],
["Minimum NOR gates needed for an AND gate",["2","3","4","5"],1,"Invert both inputs, then NOR."],
["Minimum NAND gates needed for an XOR gate",["4","3","5","6"],0,"The standard 4-NAND circuit."],
["An SOP expression is directly built with",["NOR-NOR","NAND-NAND","AND-NOR","XOR-XOR"],1,"De Morgan turns AND-OR into NAND-NAND."],
["A NAND gate with both inputs joined works as a",["Buffer","AND gate","OR gate","NOT gate"],3,"(A·A)' = A'."]]});

L("DL.4.1",{e:["A **half adder** adds two bits: Sum = A ⊕ B, Carry = A·B. It has no carry input, so it cannot be chained by itself.","A **full adder** adds three bits (A, B and carry-in): Sum = A ⊕ B ⊕ Cin, Cout = AB + Cin(A ⊕ B), which equals AB + BCin + ACin. It can be built from two half adders and one OR gate.","A **half subtractor** (A − B): Difference = A ⊕ B, Borrow = A'B. A **full subtractor** (A − B − Bin): Difference = A ⊕ B ⊕ Bin, Bout = A'B + A'Bin + BBin."],
x:"Full adder truth table (A B Cin → S Cout):\n0 0 0 → 0 0\n0 0 1 → 1 0\n0 1 0 → 1 0\n0 1 1 → 0 1\n1 0 0 → 1 0\n1 0 1 → 0 1\n1 1 0 → 0 1\n1 1 1 → 1 1\nSum is 1 when an odd number of inputs are 1; carry is 1 when two or more are 1.",
tr:["The half adder carry is AND, not OR.","The half subtractor borrow is A'B, not AB'.","A full adder uses two half adders plus an OR gate, not three half adders."],
q:[["The sum output of a half adder is",["AB","A + B","A ⊕ B","A'B"],2,"Sum is 1 when exactly one input is 1."],
["The carry output of a half adder is",["AB","A ⊕ B","A + B","(AB)'"],0,"Carry is 1 only for 1 + 1."],
["A full adder can be built from",["Three half adders","Two half adders and an OR gate","One half adder and a NOT gate","Two OR gates"],1,"The two half-adder carries are ORed."],
["The borrow of a half subtractor (A − B) is",["AB'","A'B","A ⊕ B","AB"],1,"A borrow is needed only for 0 − 1."],
["A full adder with A = 1, B = 0, Cin = 1 gives",["S = 1, Cout = 0","S = 1, Cout = 1","S = 0, Cout = 0","S = 0, Cout = 1"],3,"1 + 0 + 1 = 10."]]});

L("DL.4.2",{e:["An n-bit **ripple carry adder** chains n full adders, with each carry-out feeding the next carry-in. It is simple, but the sum is ready only after the carry has rippled through every stage, so the delay grows with n.","A **carry look-ahead adder (CLA)** computes all carries at once. For each bit, generate Gi = AiBi and propagate Pi = Ai ⊕ Bi (some books use Ai + Bi). Then Ci+1 = Gi + PiCi, which expands to C1 = G0 + P0C0, C2 = G1 + P1G0 + P1P0C0, and so on. It is faster but needs more gates.","The same adder can **subtract**: pass B through XOR gates controlled by a mode bit M and feed M in as the first carry. With M = 1, B is inverted and 1 is added, giving A + 2's complement of B = A − B."],
x:"If one full adder takes time t to produce its carry, a 4-bit ripple adder can take about 4t in the worst case (for example 0111 + 0001, where the carry runs through every stage).\nA CLA works out C1 to C4 from the inputs directly, so its delay hardly grows with the number of bits.",
tr:["Ripple carry is slow because of carry delay, not because it is wrong.","Generate is AND; propagate is XOR (or OR).","For subtraction, Cin = 1 adds the '+1' of the 2's complement."],
q:[["The main drawback of a ripple carry adder is that",["Carry delay grows with the number of bits","It cannot add odd numbers","It needs a clock","It uses NOR gates only"],0,"Each stage waits for the previous carry."],
["In a CLA, the carry generate term Gi is",["Ai + Bi","AiBi","Ai ⊕ Bi","Ai'Bi"],1,"A carry is generated when both bits are 1."],
["In a CLA, C1 equals",["G0P0","G0 ⊕ C0","G0 + P0C0","P0 + G0C0"],2,"Generated here, or propagated from C0."],
["How many full adders does an 8-bit ripple carry adder with a carry input need?",["4","7","8","16"],2,"One full adder per bit."],
["To compute A − B with an adder, B passes through XOR gates with mode 1 and Cin is set to",["0","1","B","A"],1,"Invert B and add 1: 2's complement."]]});

L("DL.4.3",{e:["A **multiplexer (MUX)**, or data selector, has 2ⁿ data inputs, n select lines and 1 output; the select lines choose which input reaches the output. For a 4:1 MUX, Y = S1'S0'I0 + S1'S0I1 + S1S0'I2 + S1S0I3. A 2ⁿ:1 MUX can implement any function of n variables.","A **demultiplexer (DEMUX)**, or data distributor, sends 1 input to one of 2ⁿ outputs chosen by n select lines. A **decoder** has n inputs and 2ⁿ outputs, with exactly one output active (for example 3-to-8). A decoder with an enable input works as a DEMUX, and any function can be built from a decoder plus OR gates.","An **encoder** does the reverse: 2ⁿ inputs to n output bits (for example 8-to-3, octal to binary), assuming only one input is active. A **priority encoder** handles several active inputs by giving the code of the highest-priority one, usually with a 'valid' output."],
x:"4:1 MUX with S1 S0 = 10 → Y = I2\n8:1 MUX from 2:1 MUXes: 4 + 2 + 1 = 7\n16:1 MUX from 4:1 MUXes: 4 + 1 = 5\n8-to-3 priority encoder (I7 highest) with I2 and I5 both 1 → output 101 (5)",
tr:["MUX: many in, one out. DEMUX: one in, many out.","Select lines = log₂(number of inputs).","A plain encoder gives a wrong code if two inputs are active; a priority encoder does not."],
q:[["How many select lines does an 8:1 MUX have?",["2","3","8","4"],1,"2³ = 8."],
["Which circuit has one input and many outputs?",["MUX","Encoder","DEMUX","Comparator"],2,"A data distributor."],
["How many outputs does a 3-to-8 decoder have?",["8","3","6","9"],0,"2³ = 8."],
["How many 2:1 MUXes are needed for an 8:1 MUX?",["4","6","7","8"],2,"4 + 2 + 1 = 7."],
["If two inputs of a priority encoder are 1 together, it outputs",["Zero always","The code of the higher-priority input","The code of the lower one","An error"],1,"That is the point of priority."]]});

L("DL.4.4",{e:["A **1-bit comparator** gives three outputs: A > B = AB', A < B = A'B, A = B = (A ⊕ B)' = A'B' + AB (an XNOR).","An **n-bit magnitude comparator** says the numbers are equal only if every bit pair is equal: with xi = XNOR(Ai, Bi), E = x3x2x1x0 for 4 bits. To decide greater or less, start at the **most significant bit**: A > B = A3B3' + x3A2B2' + x3x2A1B1' + x3x2x1A0B0'.","**Code converters** change one code into another: binary to Gray (n − 1 XOR gates for n bits), Gray to binary, BCD to Excess-3 (add 0011 to each digit), and BCD to 7-segment display decoders that light the right segments for each digit."],
x:"Compare A = 1011 and B = 1001:\nBit 3: 1 = 1, bit 2: 0 = 0, bit 1: A1 = 1, B1 = 0 → A > B (no need to look at bit 0)\n4-bit binary to Gray: G3 = B3, G2 = B3 ⊕ B2, G1 = B2 ⊕ B1, G0 = B1 ⊕ B0 → 3 XOR gates",
tr:["Equality is XNOR, not XOR.","Comparison starts at the MSB, not the LSB.","Binary to Gray needs n − 1 XOR gates, not n."],
q:[["The A = B output of a 1-bit comparator is",["XOR","XNOR","AND","NAND"],1,"XNOR is 1 when bits are equal."],
["The A > B output of a 1-bit comparator is",["AB","A'B","AB'","A + B"],2,"True only for A = 1, B = 0."],
["How many XOR gates does a 4-bit binary-to-Gray converter need?",["2","3","4","1"],1,"The MSB passes straight through."],
["A BCD to Excess-3 converter adds",["0011","0110","0001","1001"],0,"Excess-3 means plus 3."],
["Comparing two multi-bit numbers starts from the",["Least significant bit","Most significant bit","Middle bit","Parity bit"],1,"The first unequal bit from the left decides."]]});

L("DL.5.1",{e:["A **latch** is level-triggered: it can change for the whole time its enable is active. A **flip-flop** is edge-triggered: it changes only at a clock edge (rising or falling). Both store one bit.","**SR:** S = 1 sets Q to 1, R = 1 resets it, S = R = 0 holds, and S = R = 1 is invalid (for the NOR type). **JK:** like SR, but J = K = 1 toggles. **D:** Q+ = D, so the output follows the input at each clock (no invalid state). **T:** T = 1 toggles, T = 0 holds.","**Characteristic equations:** SR: Q+ = S + R'Q (with SR = 0); JK: Q+ = JQ' + K'Q; D: Q+ = D; T: Q+ = T ⊕ Q. An **excitation table** gives the inputs needed for each change Q → Q+."],
x:"JK excitation table:\nQ → Q+ | J K\n0 → 0  | 0 X\n0 → 1  | 1 X\n1 → 0  | X 1\n1 → 1  | X 0\nD flip-flop: D = Q+\nT flip-flop: T = Q ⊕ Q+",
tr:["Invalid input for a NOR SR latch is S = R = 1; for a NAND (S'R') latch it is both inputs 0.","JK with J = K = 1 toggles; SR with S = R = 1 is not allowed.","Latches are level-triggered; flip-flops are edge-triggered."],
q:[["The invalid input for an SR flip-flop (NOR type) is",["S = 0, R = 0","S = 1, R = 0","S = 0, R = 1","S = 1, R = 1"],3,"Both outputs would be forced to 0."],
["A JK flip-flop with J = K = 1 at each clock",["Sets","Resets","Toggles","Holds"],2,"That is the JK's special case."],
["The characteristic equation of a T flip-flop is",["Q+ = T","Q+ = T ⊕ Q","Q+ = TQ","Q+ = T'Q"],1,"It toggles when T = 1."],
["JK inputs needed for the change 1 → 0 are",["J = 0, K = X","J = 1, K = X","J = X, K = 0","J = X, K = 1"],3,"K = 1 resets; J does not matter."],
["A latch differs from a flip-flop because a latch is",["Edge-triggered","Level-triggered","Without memory","Always used as a counter"],1,"It responds while enable is active."]]});

L("DL.5.2",{e:["In a **level-triggered JK flip-flop with J = K = 1**, the output toggles. If the clock stays high longer than the flip-flop's propagation delay, the output toggles again and again during one clock pulse, and the final state is uncertain. This is the **race-around condition**.","It happens when the clock pulse width is **greater** than the propagation delay. Ways to avoid it: keep the pulse width shorter than the propagation delay (hard in practice), use **edge-triggered** flip-flops, or use a **master-slave JK** flip-flop.","A **master-slave JK** has two latches. The master is enabled when the clock is high and takes in J and K; the slave is enabled when the clock is low and copies the master. So the output changes only once per clock pulse."],
x:"Clock high for 50 ns, flip-flop delay 10 ns, J = K = 1:\nThe output could toggle about 5 times before the clock falls, so you cannot know the final value.\nMaster-slave: master settles while the clock is high; slave updates once when the clock goes low.",
tr:["Race-around is a JK problem with J = K = 1, not an SR or D problem.","It needs pulse width > propagation delay.","In master-slave, the master works on the high level and the slave on the low level."],
q:[["Race-around occurs in a",["D flip-flop","Level-triggered JK flip-flop with J = K = 1","T flip-flop with T = 0","SR latch with S = R = 0"],1,"Only toggling inputs can race."],
["Race-around happens when the clock pulse width is",["Less than the propagation delay","Greater than the propagation delay","Zero","Unrelated to delay"],1,"There is time for more than one toggle."],
["In a master-slave JK, the master is active when the clock is",["High","Low","Both","Never"],0,"The slave copies it when the clock is low."],
["The output of a master-slave JK changes",["Many times per pulse","Once per clock pulse","Never","Only at power-on"],1,"The two stages stop repeated toggling."],
["Another way to remove race-around is to",["Make J = K = 1","Increase the pulse width","Use edge-triggering","Remove the clock"],2,"An edge lasts too short a time to toggle twice."]]});

L("DL.5.3",{e:["A **register** is a group of flip-flops that stores a multi-bit value: an n-bit register needs n flip-flops. A **shift register** can also move its bits left or right by one place on each clock pulse.","Types by how data goes in and out: **SISO** (serial in, serial out, used as a delay line), **SIPO** (serial in, parallel out, converts serial to parallel), **PISO** (parallel in, serial out, converts parallel to serial), **PIPO** (parallel in, parallel out, plain storage and the fastest). A **universal shift register** can shift both ways and load in parallel.","Loading n bits serially needs n clock pulses. For unsigned numbers, shifting left by one place multiplies by 2 and shifting right divides by 2 (dropping any remainder). Ring and Johnson counters are shift registers with feedback."],
x:"4-bit SISO, shifting right, new bit enters at the left, starting from 0000. Input bits 1, 0, 1, 1:\nClock 1 → 1000\nClock 2 → 0100\nClock 3 → 1010\nClock 4 → 1101\n\n0011 (3) shifted left → 0110 (6)",
tr:["SIPO turns serial data into parallel; PISO does the opposite.","PIPO is the fastest because every bit moves at once.","An n-bit register needs n flip-flops, not log₂ n."],
q:[["How many flip-flops does an 8-bit register need?",["3","4","8","16"],2,"One flip-flop per bit."],
["Which shift register converts serial data to parallel?",["SISO","SIPO","PISO","PIPO"],1,"Serial in, parallel out."],
["Which type is fastest, with all bits in and out at once?",["PIPO","SISO","SIPO","PISO"],0,"No shifting is needed."],
["How many clock pulses are needed to load 4 bits serially?",["1","2","4","8"],2,"One bit per pulse."],
["Shifting an unsigned binary number one place left",["Divides it by 2","Multiplies it by 2","Adds 1","Makes it negative"],1,"Each place is worth twice as much."]]});

L("DL.5.4",{e:["An **asynchronous (ripple) counter** clocks only the first flip-flop; each next flip-flop is clocked by the output of the one before. It is simple, but the delays add up, so it is slower. A **synchronous counter** feeds the same clock to all flip-flops, so it is faster but needs more logic.","n flip-flops give up to 2ⁿ states (a mod-2ⁿ counter). A **mod-N counter** has N states and needs at least ⌈log₂ N⌉ flip-flops. In a ripple mod-N counter, a NAND gate detects the count N and resets the counter, for example Q3 and Q1 for a mod-10 (decade) counter, which resets at 1010.","A **ring counter** with n flip-flops has n states; a **Johnson (twisted ring) counter** has 2n states. Each toggling flip-flop divides the frequency by 2, and a mod-N counter divides the clock frequency by N."],
x:"Mod-10 counter: ⌈log₂ 10⌉ = 4 flip-flops; reset at 1010 using NAND(Q3, Q1)\n1 MHz clock into a mod-10 counter → 100 kHz output\n3-stage ripple counter, 10 ns per flip-flop → about 30 ns total delay, so the clock period must be longer than that\n4 flip-flops: ring counter → 4 states, Johnson → 8 states, binary → 16 states",
tr:["Mod-12 needs 4 flip-flops (3 give only 8 states).","Johnson gives 2n states; ring gives n.","A ripple counter's flip-flops are not clocked together."],
q:[["Minimum flip-flops for a mod-12 counter",["3","4","6","12"],1,"2³ = 8 < 12 ≤ 16 = 2⁴."],
["A Johnson counter with 4 flip-flops has",["4 states","16 states","8 states","2 states"],2,"2n = 8."],
["A ring counter with 5 flip-flops has",["5 states","10 states","32 states","25 states"],0,"One state per flip-flop."],
["A 1 kHz clock into a mod-8 counter gives an output of",["8 kHz","250 Hz","125 Hz","1 kHz"],2,"1000 ÷ 8 = 125 Hz."],
["In a ripple counter, the flip-flops are",["All clocked together","Clocked by the previous flip-flop's output","Not clocked","Clocked only by the last flip-flop"],1,"The change ripples from stage to stage."]]});
