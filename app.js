
/* Bloqueo de clic derecho / menú contextual */
/* Sin seleccionar, copiar, cortar ni arrastrar texto fuera de las casillas */
['selectstart','copy','cut','dragstart'].forEach(function(n){document.addEventListener(n,function(e){if(e.target&&e.target.closest&&e.target.closest('input,textarea'))return;if(e.target&&e.target.nodeType===3&&e.target.parentElement&&e.target.parentElement.closest('input,textarea'))return;e.preventDefault()},true)});
document.addEventListener('contextmenu',function(e){if(e.target&&e.target.closest&&e.target.closest('input'))return;e.preventDefault();return false},true);
document.addEventListener('mousedown',function(e){if(e.button===2){e.preventDefault();return false}},true);
function band(a){return a<17?null:a<=25?0:a<=30?1:a<=35?2:a<=40?3:a<=45?4:a<=50?5:a<=55?6:a<=59?7:8}
const pushRows=[
[73,[100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100]],
[72,[100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100]],
[71,[99,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100]],
[70,[98,100,99,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100]],
[69,[97,100,98,100,99,100,100,100,100,100,100,100,100,100,100,100,100,100]],
[68,[96,100,97,100,98,100,99,100,100,100,100,100,100,100,100,100,100,100]],
[67,[95,100,96,100,97,100,98,100,99,100,100,100,100,100,100,100,100,100]],
[66,[94,100,95,100,96,100,97,100,98,100,99,100,100,100,100,100,100,100]],
[65,[93,99,94,100,95,100,96,100,97,100,98,100,99,100,100,100,100,100]],
[64,[92,98,93,99,94,100,95,100,96,100,97,100,98,100,100,100,100,100]],
[63,[91,97,92,98,93,99,94,100,95,100,96,100,97,100,99,100,100,100]],
[62,[90,96,91,97,92,98,93,99,94,100,95,100,96,100,98,100,99,100]],
[61,[89,95,90,96,91,97,92,98,93,99,94,100,95,100,97,100,98,100]],
[60,[88,94,89,95,90,96,91,97,92,98,93,99,94,99,96,99,97,100]],
[59,[87,93,88,94,89,95,90,96,91,97,92,98,93,98,95,98,96,99]],
[58,[86,92,87,93,88,94,89,95,90,96,91,97,92,97,94,97,95,98]],
[57,[85,91,86,92,87,93,88,94,89,95,90,96,91,96,93,96,94,97]],
[56,[84,90,85,91,86,92,87,93,88,94,89,95,90,95,92,95,93,96]],
[55,[83,89,84,90,85,91,86,92,87,93,88,94,89,94,91,94,92,95]],
[54,[82,88,83,89,84,90,85,91,86,92,87,93,88,93,90,93,91,94]],
[53,[81,87,82,88,83,89,84,90,85,91,86,92,87,92,89,92,90,93]],
[52,[80,86,81,87,82,88,83,89,84,90,85,91,86,91,88,91,89,92]],
[51,[79,85,80,86,81,87,82,88,83,89,84,90,85,90,87,90,88,91]],
[50,[78,84,79,85,80,86,81,87,82,88,83,89,84,89,86,89,87,90]],
[49,[77,83,78,84,79,85,80,86,81,87,82,88,83,88,85,88,86,89]],
[48,[76,82,77,83,78,84,79,85,80,86,81,87,82,87,84,87,85,88]],
[47,[75,81,76,82,77,83,78,84,79,85,80,86,81,86,83,86,84,87]],
[46,[74,80,75,81,76,82,77,83,78,84,79,85,80,85,82,85,83,86]],
[45,[72,79,74,80,75,81,76,82,77,83,78,84,79,84,81,84,82,85]],
[44,[70,78,72,79,74,80,75,81,76,82,77,83,78,83,80,83,81,84]],
[43,[68,77,70,78,72,79,74,80,75,81,76,82,77,82,79,82,80,83]],
[42,[66,76,68,77,70,78,72,79,74,80,75,81,76,81,78,81,79,82]],
[41,[64,75,66,76,68,77,70,78,72,79,74,80,75,80,77,80,78,81]],
[40,[62,74,64,75,66,76,68,77,70,78,72,79,74,79,76,79,77,80]],
[39,[60,72,62,74,64,75,66,76,68,77,70,78,72,78,75,78,76,79]],
[38,[58,70,60,72,62,74,64,75,66,76,68,77,70,77,74,77,75,78]],
[37,[56,68,58,70,60,72,62,74,64,75,66,76,68,76,72,76,74,77]],
[36,[54,66,56,68,58,70,60,72,62,74,64,75,66,75,70,75,72,76]],
[35,[52,64,54,66,56,68,58,70,60,72,62,74,64,74,68,74,70,75]],
[34,[50,62,52,64,54,66,56,68,58,70,60,72,62,72,66,72,68,74]],
[33,[48,60,50,62,52,64,54,66,56,68,58,70,60,70,64,70,66,72]],
[32,[46,58,48,60,50,62,52,64,54,66,56,68,58,68,62,68,64,70]],
[31,[44,56,46,58,48,60,50,62,52,64,54,66,56,66,60,66,62,68]],
[30,[42,54,44,56,46,58,48,60,50,62,52,64,54,64,58,64,60,66]],
[29,[40,52,42,54,44,56,46,58,48,60,50,62,52,62,56,62,58,64]],
[28,[38,50,40,52,42,54,44,56,46,58,48,60,50,60,54,60,56,62]],
[27,[36,48,38,50,40,52,42,54,44,56,46,58,48,58,52,58,54,60]],
[26,[34,46,36,48,38,50,40,52,42,54,44,56,46,56,50,56,52,58]],
[25,[32,44,34,46,36,48,38,50,40,52,42,54,44,54,48,54,50,56]],
[24,[30,42,32,44,34,46,36,48,38,50,40,52,42,52,46,52,48,54]],
[23,[29,40,30,42,32,44,34,46,36,48,38,50,40,50,44,50,46,52]],
[22,[28,38,29,40,30,42,32,44,34,46,36,48,38,48,42,48,44,50]],
[21,[27,36,28,38,29,40,30,42,32,44,34,46,36,46,40,46,42,48]],
[20,[26,34,27,36,28,38,29,40,30,42,32,44,34,44,38,44,40,46]],
[19,[25,32,26,34,27,36,28,38,29,40,30,42,32,42,36,42,38,44]],
[18,[24,30,25,32,26,34,27,36,28,38,29,40,30,40,34,40,36,42]],
[17,[23,29,24,30,25,32,26,34,27,36,28,38,29,38,32,38,34,40]],
[16,[22,28,23,29,24,30,25,32,26,34,27,36,28,36,30,36,32,38]],
[15,[21,27,22,28,23,29,24,30,25,32,26,34,27,34,29,34,30,36]],
[14,[20,26,21,27,22,28,23,29,24,30,25,32,26,32,28,32,29,34]],
[13,[18,25,20,26,21,27,22,28,23,29,24,30,25,30,27,30,28,32]],
[12,[16,24,18,25,20,26,21,27,22,28,23,29,24,29,26,29,27,30]],
[11,[14,23,16,24,18,25,20,26,21,27,22,28,23,28,25,28,26,29]],
[10,[12,22,14,23,16,24,18,25,20,26,21,27,22,27,24,27,25,28]],
[9,[10,21,12,22,14,23,16,24,18,25,20,26,21,26,23,26,24,27]],
[8,[9,20,10,21,12,22,14,23,16,24,18,25,20,25,22,25,23,26]],
[7,[8,18,9,20,10,21,12,22,14,23,16,24,18,24,21,24,22,25]],
[6,[7,16,8,18,9,20,10,21,12,22,14,23,16,23,20,23,21,24]],
[5,[6,14,6,16,8,18,9,20,10,21,12,22,14,22,18,22,20,23]],
[4,[5,12,5,14,6,15,8,16,9,20,10,21,12,21,16,21,16,22]],
[3,[4,10,4,12,5,13,6,14,8,15,9,20,10,20,14,20,12,21]],
[2,[3,6,3,10,4,10,4,10,6,11,8,15,9,15,12,15,8,20]],
[1,[2,3,2,6,3,6,3,6,4,6,6,8,6,8,6,8,6,8]],
[0,[1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
];
// plancha and run/agility are encoded as [mark, values by age band]; sex not applicable to plancha
const plankRows=`5:15 100 100 100 100 100 100 100 100 100
5:10 99 100 100 100 100 100 100 100 100
5:05 98 99 100 100 100 100 100 100 100
5:00 97 98 99 100 100 100 100 100 100
4:55 95 97 98 99 100 100 100 100 100
4:50 94 95 97 98 99 100 100 100 100
4:45 93 94 95 97 98 99 100 100 100
4:40 91 93 94 95 97 98 99 100 100
4:35 90 91 93 94 95 97 98 99 100
4:30 89 90 91 93 94 95 97 98 100
4:25 88 89 90 91 93 94 95 97 99
4:20 86 88 89 90 91 93 94 95 98
4:15 85 86 88 89 90 91 93 94 97
4:10 84 85 86 88 89 90 91 93 95
4:05 82 84 85 86 88 89 90 91 94
4:00 81 82 84 85 86 88 89 90 93
3:55 80 81 82 84 85 86 88 89 91
3:50 78 80 81 82 84 85 86 88 90
3:45 77 78 80 81 82 84 85 86 89
3:40 76 77 78 80 81 82 84 85 88
3:35 74 76 77 78 80 81 82 84 86
3:30 73 74 76 77 78 80 81 82 85
3:25 72 73 74 76 77 78 80 81 84
3:20 70 72 73 74 76 77 78 80 82
3:15 69 70 72 73 74 76 77 78 81
3:10 68 69 70 72 73 74 76 77 80
3:05 66 68 69 70 72 73 74 76 78
3:00 65 66 68 69 70 72 73 74 77
2:55 64 65 66 68 69 70 72 73 76
2:50 62 64 65 66 68 69 70 72 74
2:45 61 62 64 65 66 68 69 70 73
2:40 60 61 62 64 65 66 68 69 72
2:35 58 60 61 62 64 65 66 68 70
2:30 57 58 60 61 62 64 65 66 69
2:25 56 57 58 60 61 62 64 65 68
2:20 54 56 57 58 60 61 62 64 66
2:15 53 54 56 57 58 60 61 62 65
2:10 52 53 54 56 57 58 60 61 64
2:05 50 52 53 54 56 57 58 60 62
2:00 49 50 52 53 54 56 57 58 61
1:55 48 49 50 52 53 54 56 57 60
1:50 47 48 49 50 52 53 54 56 58
1:45 45 47 48 49 50 52 53 54 57
1:40 44 45 47 48 49 50 52 53 56
1:35 43 44 45 47 48 49 50 52 54
1:30 41 43 44 45 47 48 49 50 53
1:25 40 41 43 44 45 47 48 49 52
1:22 39 40 41 43 44 45 47 48 50
1:19 37 39 40 41 43 44 45 47 49
1:16 36 37 39 40 41 43 44 45 48
1:13 35 36 37 39 40 41 43 44 47
1:10 33 35 36 37 39 40 41 43 45
1:07 32 33 35 36 37 39 40 41 44
1:04 31 32 33 35 36 37 39 40 43
1:01 30 31 32 33 35 36 37 39 41
0:58 28 30 31 32 33 35 36 37 40
0:55 27 28 30 31 32 33 35 36 39
0:52 25 27 28 30 31 32 33 35 37
0:49 24 25 27 28 30 31 32 33 36
0:46 23 24 25 27 28 30 31 32 35
0:43 21 23 24 25 27 28 30 31 33
0:40 20 21 23 24 25 27 28 30 32
0:36 19 20 21 23 24 25 27 28 31
0:35 18 19 20 21 23 24 25 27 30
0:34 17 18 19 20 21 23 24 25 28
0:33 16 17 18 19 20 21 23 24 27
0:32 15 16 17 18 19 20 21 23 25
0:31 14 15 16 17 18 19 20 21 24
0:30 13 14 15 16 17 18 19 20 23
0:29 12 13 14 15 16 17 18 19 21
0:28 11 12 13 14 15 16 17 18 20
0:27 10 11 12 13 14 15 16 17 19
0:26 9 10 11 12 13 14 15 16 18
0:25 8 9 10 11 12 13 14 15 17
0:24 7 8 9 10 11 12 13 14 16
0:23 6 7 8 9 10 11 12 13 15
0:22 5 6 7 8 9 10 11 12 14
0:21 4 5 6 7 8 9 10 11 13
0:20 3 4 5 6 7 8 9 10 12
0:19 2 3 4 5 6 7 8 9 11
0:18 1 2 3 4 5 6 7 8 9
0:17 0 1 2 3 4 5 6 7 8
0:16 0 0 1 2 3 4 5 6 7
0:15 0 0 0 0 0 0 0 0 0`.split('\n').map(x=>{let a=x.split(' ');return [a[0],a.slice(1).map(Number)]});
const runRows=`06:26 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100
06:34 98 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100
06:42 96 100 98 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100
06:50 94 100 96 100 98 100 100 100 100 100 100 100 100 100 100 100 100 100
06:58 92 100 94 100 96 100 98 100 100 100 100 100 100 100 100 100 100 100
07:06 90 100 92 100 94 100 96 100 98 100 100 100 100 100 100 100 100 100
07:14 88 100 90 100 92 100 94 100 96 100 98 100 100 100 100 100 100 100
07:22 86 98 88 100 90 100 92 100 94 100 96 100 100 100 100 100 100 100
07:30 84 96 86 98 88 100 90 100 92 100 94 100 100 100 100 100 100 100
07:38 82 94 84 96 86 98 88 100 90 100 92 100 100 100 100 100 100 100
07:46 80 92 82 94 84 96 86 100 88 100 90 100 100 100 100 100 100 100
07:54 78 90 80 92 82 94 84 98 86 100 88 100 98 100 100 100 100 100
08:02 76 88 78 90 80 92 82 96 84 100 86 100 96 100 100 100 100 100
08:10 74 86 76 88 78 90 80 94 82 98 84 100 94 100 100 100 100 100
08:18 72 84 74 86 76 88 78 92 80 96 82 100 92 100 100 100 100 100
08:26 70 82 72 84 74 86 76 90 78 94 80 98 90 100 98 100 100 100
08:34 68 80 70 82 72 84 74 88 76 92 78 96 88 100 96 100 100 100
08:42 66 78 68 80 70 82 72 86 74 90 76 94 86 100 94 100 100 100
08:50 64 76 66 78 68 80 70 84 72 88 74 92 84 100 92 100 98 100
08:56 62 74 64 76 66 78 68 82 70 86 72 90 82 100 90 100 96 100
09:06 60 72 62 74 64 76 66 80 68 84 70 88 80 100 88 100 94 100
09:14 58 70 60 72 62 74 64 78 66 82 68 86 78 100 86 100 92 100
09:22 56 68 58 70 60 72 62 76 64 80 66 84 76 100 84 100 90 100
09:30 54 66 56 68 58 70 60 74 62 78 64 82 74 100 82 100 88 100
09:36 52 64 54 66 56 68 58 72 60 76 62 80 72 100 80 100 86 100
09:46 50 62 52 64 54 66 56 70 58 74 60 78 70 98 78 100 84 100
09:54 48 60 50 62 52 64 54 68 56 72 58 76 68 96 76 100 82 100
10:02 46 58 48 60 50 62 52 66 54 70 56 74 66 94 74 100 80 100
10:10 44 56 46 58 48 60 50 64 52 68 54 72 64 92 72 100 78 100
10:18 42 54 44 56 46 58 48 62 50 66 52 70 62 90 70 98 76 100
10:26 40 52 42 54 44 56 46 60 48 64 50 68 60 88 68 96 74 100
10:34 38 50 40 52 42 54 44 58 46 62 48 66 58 86 66 94 72 98
10:42 36 48 38 50 40 52 42 56 44 60 46 64 56 84 64 92 70 96
10:50 34 46 36 48 38 50 40 54 42 58 44 62 54 82 62 90 68 94
10:56 32 44 34 46 36 48 38 52 40 56 42 60 52 80 60 88 66 92
11:06 30 42 32 44 34 46 36 50 38 54 40 58 50 78 58 86 64 90
11:14 28 40 30 42 32 44 34 48 36 52 38 56 48 76 56 84 62 88
11:22 26 38 28 40 30 42 32 46 34 50 36 54 46 74 54 82 60 86
11:30 24 36 26 38 28 40 30 44 32 48 34 52 44 72 52 80 58 84
11:38 22 34 24 36 26 38 28 42 30 46 32 50 42 70 50 78 56 82
11:46 20 32 22 34 24 36 26 40 28 44 30 48 40 68 48 76 54 80
11:54 19 30 20 32 22 34 24 38 26 42 28 46 38 66 46 74 52 78
12:02 18 28 19 30 20 32 22 36 24 40 26 44 36 64 44 72 50 76
12:10 17 26 18 28 19 30 20 34 22 38 24 42 34 62 42 70 48 74
12:18 16 24 17 26 18 28 19 32 20 36 22 40 32 60 40 68 46 72
12:26 15 22 16 24 17 26 18 30 19 34 20 38 30 58 38 66 44 70
12:34 14 20 15 22 16 24 17 28 18 32 20 36 28 56 36 64 42 68
12:42 13 19 14 20 15 22 16 26 17 30 19 34 26 54 34 62 40 66
12:50 12 18 13 19 14 20 15 24 16 28 18 32 24 52 32 60 38 64
12:58 11 17 12 18 13 19 14 22 15 26 17 30 22 50 30 58 36 62
13:06 10 16 11 17 12 18 13 20 14 24 16 28 20 48 28 56 34 60
13:14 9 15 10 16 11 17 12 19 13 22 15 26 20 46 26 54 32 58
13:22 8 14 9 15 10 16 11 18 12 20 14 24 19 44 24 52 30 56
13:30 7 13 8 14 9 15 10 17 11 19 13 22 18 42 22 50 28 54
13:38 6 12 7 13 8 14 9 16 10 18 12 20 17 40 20 48 26 52
13:46 5 11 6 12 7 13 8 15 9 17 11 19 16 38 20 46 24 50
13:54 4 10 5 11 6 12 7 14 8 16 10 18 15 36 19 44 22 48
14:02 3 9 4 10 5 11 6 13 7 15 9 17 14 34 18 42 20 46
14:10 2 8 3 9 4 10 5 12 6 14 8 16 13 32 17 40 19 44
14:18 1 7 2 8 3 9 4 11 5 13 7 15 12 30 16 38 18 42
14:26 0 6 1 7 2 8 3 10 4 12 6 14 11 28 15 36 17 40
14:34 0 5 0 6 1 7 2 9 3 11 5 13 10 26 14 34 16 38
14:42 0 4 0 5 0 6 1 8 2 10 4 12 8 24 13 32 15 36
14:50 0 3 0 4 0 5 0 7 1 9 3 11 6 22 12 30 14 34
14:58 0 2 0 3 0 4 0 6 0 8 2 10 4 20 11 28 13 32
15:06 0 1 0 2 0 3 0 5 0 7 1 9 3 18 10 26 12 30
15:14 0 0 0 1 0 2 0 4 0 6 0 8 2 16 6 24 11 28
16:22 0 0 0 1 0 1 0 3 0 5 0 7 1 14 3 22 10 26
16:30 0 0 0 0 0 2 0 2 0 4 0 6 0 12 2 20 4 24
16:38 0 0 0 0 0 1 0 1 0 3 0 5 0 10 1 14 3 22
16:46 0 0 0 0 0 0 0 1 0 2 0 4 0 4 0 6 2 20
16:54 0 0 0 0 0 0 0 0 0 1 0 3 0 3 0 4 1 14
16:02 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0`.split('\n').map(x=>{let a=x.split(' ');return [a[0],a.slice(1).map(Number)]});
const agilRows=`11.6 100 100 100 100 100 100 100 100 100 100
11.7 100 100 100 100 100 100 100 100 100 100
11.8 100 100 100 100 100 100 100 100 100 100
11.9 99 100 100 100 100 100 100 100 100 100
12 97 100 100 100 100 100 100 100 100 100
12.1 95 100 99 100 100 100 100 100 100 100
12.2 93 100 97 100 100 100 100 100 100 100
12.3 91 100 95 100 99 100 100 100 100 100
12.4 89 100 93 100 97 100 100 100 100 100
12.5 86 100 91 100 95 100 99 100 100 100
12.6 83 100 89 100 93 100 97 100 100 100
12.7 80 100 86 100 91 100 95 100 100 100
12.8 77 98 83 100 89 100 93 100 100 100
12.9 74 96 80 100 86 100 91 100 99 100
13 72 94 77 98 83 100 89 100 97 100
13.1 71 92 74 96 80 100 86 100 95 100
13.2 68 90 72 94 77 98 83 100 93 100
13.3 65 88 71 92 74 96 80 100 91 100
13.4 62 86 68 90 72 94 77 98 89 100
13.5 59 84 65 88 71 92 74 96 86 100
13.6 56 82 62 86 68 90 72 94 83 98
13.7 53 80 59 84 65 88 71 92 80 96
13.8 50 78 56 82 62 86 68 90 77 100
13.9 48 76 53 80 59 84 65 88 74 98
14 46 74 50 78 56 82 62 86 72 96
14.1 43 72 48 76 53 80 59 84 71 94
14.2 40 70 46 74 50 78 56 82 68 92
14.3 38 68 43 72 48 76 53 80 65 90
14.4 36 66 40 70 46 74 50 78 62 88
14.5 34 64 38 68 43 72 48 76 59 86
14.6 32 62 36 66 40 70 46 74 56 84
14.7 30 60 34 64 38 68 43 72 53 82
14.8 28 58 32 62 36 66 40 70 50 80
14.9 26 56 30 60 34 64 38 68 48 78
15 24 54 28 58 32 62 36 66 46 76
15.1 22 52 26 56 30 60 34 64 43 74
15.2 20 50 24 54 28 58 32 62 40 72
15.3 19 48 22 52 26 56 30 60 38 70
15.4 18 46 20 50 24 54 28 58 36 68
15.5 17 44 19 48 22 52 26 56 34 66
15.6 16 42 18 46 20 50 24 54 32 64
15.7 15 40 17 44 19 48 22 52 30 62
15.8 14 38 16 42 18 46 20 50 28 60
15.9 13 36 15 40 17 44 19 48 26 58
16 12 34 14 38 16 42 18 46 24 56
16.1 11 32 13 36 15 40 17 44 22 54
16.2 10 30 12 34 14 38 16 42 20 52
16.3 9 28 11 32 13 36 15 40 19 50
16.4 8 26 10 30 12 34 14 38 18 48
16.5 7 24 9 28 11 32 13 36 17 46
16.6 6 22 8 26 10 30 12 34 16 44
16.7 5 20 7 24 9 28 11 32 15 42
16.8 4 19 6 22 8 26 10 30 14 40
16.9 3 18 5 20 7 24 9 28 13 38
17 2 17 4 19 6 22 8 26 12 36
17.1 1 16 3 18 5 20 7 24 11 34
17.2 0 15 2 17 4 19 6 22 10 32
17.3 0 14 1 16 3 18 5 20 7 30
17.4 0 13 0 15 2 17 4 19 6 28
17.5 0 12 0 14 1 16 3 18 5 26
17.6 0 11 0 13 0 15 2 17 4 24
17.7 0 10 0 12 0 14 1 16 3 22
17.8 0 9 0 11 0 13 0 15 2 20
17.9 0 8 0 10 0 12 0 14 1 19
18 0 7 0 9 0 11 0 13 0 18
18.1 0 6 0 8 0 10 0 12 0 17
18.2 0 5 0 7 0 9 0 11 0 16
18.3 0 4 0 6 0 8 0 10 0 15
18.4 0 3 0 5 0 7 0 9 0 14
18.5 0 2 0 4 0 6 0 8 0 10
18.6 0 1 0 3 0 5 0 7 0 9
18.7 0 0 0 2 0 4 0 6 0 8
18.8 0 0 0 1 0 3 0 5 0 7
18.9 0 0 0 0 0 2 0 4 0 6
19 0 0 0 0 0 0 0 0 0 0`.split('\n').map(x=>{let a=x.split(' ');return [parseFloat(a[0]),a.slice(1).map(Number)]});
/* Coherencia de las tablas: una marca mejor nunca puede puntuar menos que una peor.
   El BOE publica dos erratas (agilidad 41-45 mujeres: 13,6 s=98 y 13,7 s=96 pero 13,8 s=100;
   carrera 31-35 mujeres: 16:22=1 pero 16:30=2). Se aplica la envolvente monótona por columna
   (de la marca más lenta a la más rápida), que solo corrige esos puntos. */
(function(){[agilRows,runRows].forEach(function(rows){
  const n=rows[0][1].length;
  for(let c=0;c<n;c++)for(let i=rows.length-2;i>=0;i--)if(rows[i][1][c]<rows[i+1][1][c])rows[i][1][c]=rows[i+1][1][c];
})})();
/* ===== LÍMITES Y VALIDACIÓN (rango = primera y última marca del Anexo II) ===== */
const LIM={age:[17,65],push:[0,500],plank:[0,3599],run:[180,3599],agil:[5,60]};   /* límites de sentido común: fuera de tabla se puntúa 0 o 100 */
const LIM_TXT={age:'17–65 años',push:'0–500 rep.',plank:'0:00–59:59',run:'3:00–59:59',agil:'5,0–60,0 s'};
function inR(v,k){return !isNaN(v)&&v>=LIM[k][0]&&v<=LIM[k][1]}
function setErr(id,bad,key){
  const el=document.getElementById(id),w=el.parentElement;
  el.classList.toggle('bad',bad);
  let m=w.querySelector('.err');
  if(!m){m=document.createElement('div');m.className='err';m.setAttribute('role','alert');w.appendChild(m)}
  m.textContent='';m.appendChild(document.createTextNode('⚠ PARÁMETRO NO VÁLIDO'));const sm=document.createElement('small');sm.textContent='Rango: '+LIM_TXT[key];m.appendChild(sm);
  m.style.display=bad?'block':'none';
}
function banner(){return '<div class="err-banner" role="alert">⚠ PARÁMETRO NO VÁLIDO<small>Revisa los campos marcados en rojo.</small></div>'}
function intOk(el){return /^\d+$/.test(String(el.value).trim())}
function validateAge(id){const el=document.getElementById(id);const ok=intOk(el)&&inR(+el.value,'age');setErr(id,!ok,'age');return ok}
function validateSim(a,plv,runv,agv){
  let ok=validateAge('sage');
  const okP=intOk(push)&&inR(+push.value,'push');setErr('push',!okP,'push');
  const okPl=inR(plv,'plank');setErr('plank',!okPl,'plank');
  const okR=inR(runv,'run');setErr('run',!okR,'run');
  const needAg=!(ok&&a>45);
  const okAg=needAg?inR(agv,'agil'):true;setErr('agil',!okAg,'agil');
  ok=ok&&okP&&okPl&&okR&&okAg;
  if(!ok)document.getElementById('simout').innerHTML=banner();
  return ok;
}
/* Separadores equivalentes: "." "," ":" se tratan igual */
function cleanInput(el){const v=el.value.replace(/[^0-9.,:]/g,'');if(v!==el.value)el.value=v}
function parseTime(s){
  s=String(s==null?'':s).replace(/\s+/g,'');
  if(!s)return NaN;
  const p=s.split(/[.,:]/);
  if(p.length===1)return /^\d+$/.test(p[0])?Number(p[0]):NaN;           /* solo número = segundos */
  if(p.length!==2||!/^\d+$/.test(p[0])||!/^\d*$/.test(p[1]))return NaN;
  const m=Number(p[0]),sec=p[1]===''?0:Number(p[1]);
  if(sec>59)return NaN;
  return m*60+sec;
}
function parseAgil(s){
  s=String(s==null?'':s).replace(/\s+/g,'');
  if(!/^\d+([.,:]\d*)?$/.test(s))return NaN;
  const v=Math.floor(Number(s.replace(/[,:]/,'.'))*10+1e-9)/10;
  return v>0?v:NaN;
}
function fmtMark(x){return isNaN(x)?'Formato no válido':fmtSec(x)}
function fmtAgil(x){return isNaN(x)?'Formato no válido':String(x).replace('.',',')+' s'}
function scorePush(x,a,s){let bi=band(a);if(bi===null)return 0;for(const r of pushRows){let v=r[1][bi*2+(s==='F'?1:0)];if(x>=r[0])return v}return 0}
function scorePlank(x,a){let bi=band(a);if(bi===null)return 0;for(const r of plankRows){if(x>=parseTime(r[0]))return r[1][bi]}return 0}
function scoreRun(x,a,s){let bi=band(a);if(bi===null)return 0;for(const r of runRows){let v=r[1][bi*2+(s==='F'?1:0)];if(x<=parseTime(r[0]))return v}return 0}
function scoreAgil(x,a,s){if(a>45)return null;let bi=band(a);if(bi===null)return 0;for(const r of agilRows){let v=r[1][bi*2+(s==='F'?1:0)];if(x<=r[0])return v}return 0}
function minMark(rows,a,s,kind){let bi=band(a);if(bi===null)return null;for(let i=rows.length-1;i>=0;i--){let r=rows[i];let idx=kind==='push'?bi*2+(s==='F'?1:0):(kind==='agil'||kind==='run')?bi*2+(s==='F'?1:0):bi;let v=r[1][idx];if(v>=20)return kind==='push'?r[0]:r[0]}return null}
function fmtSec(x){return Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0')}
function minimum(a,s){
let bp=band(a);if(bp===null)return '<p>Edad válida desde 17 años.</p>';
let p=minMark(pushRows,a,s,'push'), pl=minMark(plankRows,a,s,'plank'), ru=minMark(runRows,a,s,'run'), ag=a<=45?minMark(agilRows,a,s,'agil'):null;
document.getElementById('minout').innerHTML=`<table><tr><th>Prueba</th><th>Mínimo para 20 puntos</th><th>Puntos</th></tr>
<tr><td>Flexo-extensiones</td><td>${p} repeticiones</td><td>20</td></tr>
<tr><td>Plancha isométrica</td><td>${pl}</td><td>20</td></tr>
<tr class="tap-run" tabindex="0" data-run="${ru}" title="Doble clic o doble toque: ritmo medio por km"><td>Carrera 2.000 m</td><td>${ru}</td><td>20</td></tr>
<tr><td>Circuito agilidad-velocidad</td><td>${ag===null?exSpan(s):String(ag).replace('.',',')+' s'}</td><td>${ag===null?'—':'20'}</td></tr></table>
<p class="small">Para ser «Apto» con carácter general se deben alcanzar al menos 20 puntos en cada prueba. La norma permite que se establezcan exigencias superiores en determinados destinos. <b>Consejo:</b> haz doble clic (o doble toque) en la carrera para ver el ritmo medio por km.${ag===null?' '+(s==='F'?'Exenta':'Exento')+' del circuito de agilidad-velocidad a partir de 46 años (el Anexo II no lo barema).':''}</p>`;
}
function polar(cx,cy,r,angle){let rad=(angle-90)*Math.PI/180;return [cx+r*Math.cos(rad),cy+r*Math.sin(rad)]}
function renderRadar(scores,sx){
  const labels=[['Fuerza',scores[0]],['Core',scores[1]],['Resist.',scores[2]],['Agilidad',scores[3]]];
  const cx=200,cy=175,R=120;
  const pts=[];
  for(let i=0;i<4;i++){let p=polar(cx,cy,R*(scores[i]/100),i*90);pts.push(p.join(','))}
  const full=[];for(let i=0;i<4;i++) full.push(polar(cx,cy,R,i*90).join(','));
  let grids='';
  [25,50,75,100].forEach(v=>{let gp=[];for(let i=0;i<4;i++)gp.push(polar(cx,cy,R*v/100,i*90).join(','));grids+=`<polygon class="radar-grid" points="${gp.join(' ')}"/>`;});
  let axes='';for(let i=0;i<4;i++){let p=polar(cx,cy,R,i*90);axes+=`<line class="radar-axis" x1="${cx}" y1="${cy}" x2="${p[0]}" y2="${p[1]}"/>`;}
  const pos=[{x:200,y:16,a:'middle'},{x:340,y:180,a:'start'},{x:200,y:336,a:'middle'},{x:60,y:180,a:'end'}];
  let txt='';for(let i=0;i<4;i++){let q=pos[i];txt+=`<text class="axis-label" x="${q.x}" y="${q.y}" text-anchor="${q.a}">${labels[i][0]}</text><text class="axis-value${labels[i][1]===null?' axis-exento':''}" x="${q.x}" y="${q.y+15}" text-anchor="${q.a}">${labels[i][1]===null?exTxt(sx):labels[i][1]}</text>`;}
  let dots=pts.map(p=>{let [x,y]=p.split(',');return `<circle class="radar-point" cx="${x}" cy="${y}" r="5"/>`;}).join('');
  return `<svg viewBox="0 0 400 360" role="img" aria-label="Gráfico de resultados TGCF"><g>${grids}${axes}<polygon class="radar-grid" points="${full.join(' ')}"/><polygon class="radar-fill" points="${pts.join(' ')}"/>${dots}${txt}</g></svg>`;
}
function simCalc(){
  let a=+sage.value,s=ssex.value;
  let plv=parseTime(plank.value),runv=parseTime(run.value),agv=parseAgil(agil.value);
  if(!validateSim(a,plv,runv,agv))return;
  let p=scorePush(+push.value,a,s),pl=scorePlank(plv,a),r=scoreRun(runv,a,s),ag=scoreAgil(agv,a,s);
  let vals=[p,pl,r].concat(ag===null?[]:[ag]);
  let apt=vals.every(x=>x>=20);
  let sexName=s==='F'?'Mujer':'Hombre';
  let below=vals.filter(x=>x<20).length;
  let stateText=apt?'TODAS LAS PRUEBAS SUPERADAS':(below+' PRUEBA'+(below===1?'':'S')+' POR DEBAJO DE 20 PUNTOS');
  document.getElementById('simout').innerHTML=`
  <div class="sim-result">
   <div class="radar-card">
    <div class="radar-head"><div><div class="radar-title">TGCF</div><div class="small">${a} años</div><div class="small">${sexName}</div></div></div>
    <div class="radar-wrap">${renderRadar([p,pl,r,ag],s)}</div>
    <div class="scoreline"><span class="status ${apt?'':'no'}">${apt?'✓ APTO':'✕ NO APTO'}</span></div>
   </div>
   <div class="sim-table">
    <div class="result-tag"><span>Resultado de evaluación</span><strong class="threshold">${stateText}</strong></div>
    <table><tr><th>Prueba</th><th>Marca</th><th>Puntos</th></tr>
     <tr><td>Flexo-extensiones</td><td>${esc(push.value)} rep.</td><td>${p}</td></tr>
     <tr><td>Plancha</td><td>${fmtMark(plv)}</td><td>${pl}</td></tr>
     <tr><td>2.000 m</td><td>${fmtMark(runv)}</td><td>${r}</td></tr>
     <tr><td>Agilidad-velocidad</td><td>${a>45?exSpan(s):fmtAgil(agv)}</td><td>${ag===null?'—':ag}</td></tr>
    </table>
    <div class="metric-cards">
     <div class="metric"><div class="metric-name">Fuerza</div><div class="metric-score">${p} <span class="pts-unit">PTS</span></div></div>
     <div class="metric"><div class="metric-name">Core</div><div class="metric-score">${pl} <span class="pts-unit">PTS</span></div></div>
     <div class="metric"><div class="metric-name">Resistencia</div><div class="metric-score">${r} <span class="pts-unit">PTS</span></div></div>
     <div class="metric"><div class="metric-name">Agilidad</div><div class="metric-score">${ag===null?exSpan(s):ag+' PTS'}</div></div>
    </div>
    <p class="small">${a>45?(s==='F'?'Exenta':'Exento')+' del circuito de agilidad-velocidad a partir de 46 años: el Anexo II no proporciona tabla y no se utiliza para el resultado.':'Umbral de aptitud: 20 puntos en cada prueba.'}</p>
   </div>
  </div>`;
}
function setSex(id,v,btn,fn){
  document.getElementById(id).value=v;
  btn.parentElement.querySelectorAll('.segbtn').forEach(function(b){const on=b===btn;b.classList.toggle('active',on);b.setAttribute('aria-checked',on?'true':'false');b.tabIndex=on?0:-1});
  fn();
}
/* Simulación: al cambiar edad o sexo se cargan los mínimos (20 pts) y luego se pueden modificar */
function fillSimMins(){
  const a=+sage.value,sx=ssex.value;
  if(!(intOk(sage)&&inR(a,'age')))return;
  const p=minMark(pushRows,a,sx,'push'),pl=minMark(plankRows,a,sx,'plank'),ru=minMark(runRows,a,sx,'run'),ag=a<=45?minMark(agilRows,a,sx,'agil'):null;
  if(p!==null)push.value=String(p);
  if(pl!==null)plank.value=String(pl);
  if(ru!==null)run.value=String(ru);
  setExento(a>45||ag===null);
  if(!(a>45||ag===null))agil.value=String(ag).replace('.',',');
}
function esc(v){return String(v).replace(/[&<>"'`]/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function exTxt(sx){return sx==='F'?'EXENTA':'EXENTO'}
function exSpan(sx){return '<span class="rojo">'+exTxt(sx)+'</span>'}
function setExento(on){
  agil.readOnly=on;agil.classList.toggle('exento',on);agil.setAttribute('aria-disabled',on?'true':'false');
  if(on){agil.value=exTxt(ssex.value);if(document.activeElement===agil)agil.blur()}
}
function simChange(){fillSimMins();simCalc()}
function minCalc(){if(!validateAge('mage')){document.getElementById('minout').innerHTML=banner();return}minimum(+mage.value,msex.value)}
function show(id,b){['min','sim','ing'].forEach(function(k){document.getElementById(k).classList.toggle('oculto',id!==k)});document.querySelectorAll('.tab').forEach(x=>{x.classList.remove('active');x.setAttribute('aria-selected','false');x.tabIndex=-1});b.classList.add('active');b.setAttribute('aria-selected','true');b.tabIndex=0;if(id==='min')minCalc();else if(id==='sim')simCalc();else ingCalc()}

/* ===== Táctil: mantener pulsado un instante y deslizar para subir/bajar valores =====
   Si el dedo se mueve antes de que se active, la página se desplaza con normalidad. */
(function(){
  const CFG={
    sage:{t:'int',min:17,max:65,def:41},mage:{t:'int',min:17,max:65,def:41},
    push:{t:'int',min:0,max:73,def:30},
    plank:{t:'time',min:0,max:315,def:150},run:{t:'time',min:386,max:1014,def:660},
    agil:{t:'dec',min:11.6,max:19,def:15},
    /* pestaña INGRESO */
    ipush:{t:'int',min:0,max:99,def:20},iplank:{t:'time',min:0,max:360,def:60},
    irun:{t:'time',min:300,max:1200,def:600},iagil:{t:'dec',min:11.6,max:20,def:15},
    iswim:{t:'time',min:30,max:180,def:60}
  };
  const HOLD=260,PX=12,CANCEL=9;
  const clamp=(v,c)=>Math.min(c.max,Math.max(c.min,v));
  function read(el,c){
    let v;
    if(c.t==='time')v=parseTime(el.value);
    else if(c.t==='dec')v=parseAgil(el.value);
    else v=/^\d+$/.test(String(el.value).trim())?parseInt(el.value,10):NaN;
    return clamp(isNaN(v)?c.def:v,c);
  }
  function fmt(v,c){
    if(c.t==='time')return Math.floor(v/60)+':'+String(v%60).padStart(2,'0');
    if(c.t==='dec')return v.toFixed(1).replace('.',',');
    return String(v);
  }
  function vib(n){if(navigator.vibrate){try{navigator.vibrate(n)}catch(_){}}}
  Object.keys(CFG).forEach(function(id){
    const el=document.getElementById(id),c=CFG[id];
    if(!el)return;
    let st=null;
    function stop(){if(!st)return false;clearTimeout(st.timer);const was=st.armed;st=null;document.body.classList.remove('dragging');el.classList.remove('dragging');return was}
    el.addEventListener('touchstart',function(e){
      if(el.readOnly||e.touches.length!==1){stop();return}
      const t=e.touches[0];
      st={x:t.clientX,y:t.clientY,v:read(el,c),armed:false,last:null,timer:null};
      st.timer=setTimeout(function(){
        if(!st)return;
        st.armed=true;st.last=st.v;el.blur();                      /* sin teclado */
        document.body.classList.add('dragging');el.classList.add('dragging');vib(12);
      },HOLD);
    },{passive:true});
    el.addEventListener('touchmove',function(e){
      if(!st)return;
      const t=e.touches[0];
      if(!st.armed){                                               /* aún no activado: era un desplazamiento */
        if(Math.abs(t.clientY-st.y)>CANCEL||Math.abs(t.clientX-st.x)>CANCEL)stop();
        return;
      }
      e.preventDefault();                                          /* ya activado: la página no se mueve */
      const dy=st.y-t.clientY,d=Math.floor(Math.abs(dy)/PX);
      const steps=d+Math.floor(d*d/(c.t==='time'?14:70));          /* aceleración */
      const unit=c.t==='dec'?0.1:1;
      let nv=clamp(st.v+Math.sign(dy)*steps*unit,c);
      nv=c.t==='dec'?Math.round(nv*10)/10:Math.round(nv);
      if(nv!==st.last){
        st.last=nv;el.value=fmt(nv,c);
        el.dispatchEvent(new Event('input',{bubbles:true}));vib(3);
      }
    },{passive:false});
    function end(e){const was=stop();if(was){if(e.cancelable)e.preventDefault();el.blur()}}
    el.addEventListener('touchend',end);
    el.addEventListener('touchcancel',end);
  });

  /* Rueda del ratón (con la casilla seleccionada) y flechas del teclado: suben/bajan el valor */
  Object.keys(CFG).forEach(function(id){
    const el=document.getElementById(id),c=CFG[id];
    if(!el)return;
    const unit=c.t==='dec'?0.1:1;
    function move(dir,mult){
      let v=read(el,c)+dir*unit*(mult||1);
      v=clamp(c.t==='dec'?Math.round(v*10)/10:Math.round(v),c);
      el.value=fmt(v,c);el.dispatchEvent(new Event('input',{bubbles:true}));
    }
    el.addEventListener('wheel',function(e){
      if(document.activeElement!==el)return;          /* solo si has pinchado en la casilla */
      e.preventDefault();
      if(!e.deltaY)return;
      move(e.deltaY<0?1:-1,e.shiftKey?5:1);
    },{passive:false});
    el.addEventListener('keydown',function(e){
      if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();move(e.key==='ArrowUp'?1:-1,e.shiftKey?5:1)}
    });
  });

  /* Flechas ▲▼ en las cuatro marcas (se suman al toque y arrastre y al teclado) */
  ['push','plank','run','agil','ipush','iplank','irun','iagil','iswim'].forEach(function(id){
    const el=document.getElementById(id),c=CFG[id];
    if(!el||el.closest('.stepwrap'))return;
    const w=document.createElement('div');w.className='stepwrap';
    el.parentNode.insertBefore(w,el);w.appendChild(el);
    const unit=c.t==='dec'?0.1:1;
    function bump(dir){
      let v=read(el,c)+dir*unit;v=clamp(c.t==='dec'?Math.round(v*10)/10:Math.round(v),c);
      el.value=fmt(v,c);el.dispatchEvent(new Event('input',{bubbles:true}));
    }
    const box=document.createElement('div');box.className='stepbtns';
    [['▲',1,'Subir'],['▼',-1,'Bajar']].forEach(function(d){
      const b=document.createElement('button');b.type='button';b.className='stepbtn';b.textContent=d[0];b.setAttribute('aria-label',d[2]);b.tabIndex=-1;
      let t1=null,t2=null;
      function off(){clearTimeout(t1);clearInterval(t2);t1=t2=null}
      b.addEventListener('pointerdown',function(e){e.preventDefault();bump(d[1]);off();t1=setTimeout(function(){t2=setInterval(function(){bump(d[1])},90)},420)});
      ['pointerup','pointerleave','pointercancel'].forEach(function(n){b.addEventListener(n,off)});
      b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();bump(d[1])}});
      box.appendChild(b);
    });
    w.appendChild(box);
  });
})();
/* ===== Teclado: flechas en pestañas y en los botones de sexo ===== */
(function(){
  function nav(group,sel,e){
    const k=e.key;if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].indexOf(k)<0)return;
    const items=[].slice.call(group.querySelectorAll(sel));let i=items.indexOf(document.activeElement);if(i<0)return;
    if(k==='Home')i=0;else if(k==='End')i=items.length-1;else i=(i+(k==='ArrowLeft'||k==='ArrowUp'?-1:1)+items.length)%items.length;
    e.preventDefault();items[i].focus();items[i].click();
  }
  document.querySelectorAll('.tabs').forEach(function(g){g.addEventListener('keydown',function(e){nav(g,'.tab',e)})});
  document.querySelectorAll('.seg').forEach(function(g){g.addEventListener('keydown',function(e){nav(g,'.segbtn',e)})});
})();


/* ===== Modo claro / oscuro ===== */
function setTheme(t,save){
  t=t==='light'?'light':'dark';
  document.documentElement.setAttribute('data-theme',t);
  const tc=document.querySelector('meta[name=theme-color]');if(tc)tc.setAttribute('content',t==='light'?'#f2f5ef':'#0b0e08');
  const b=document.getElementById('themeBtn');
  if(b){
    b.textContent=t==='light'?'☀️':'🌙';                       /* muestra solo el emoji del modo actual */
    const msg=t==='light'?'Cambiar a modo oscuro':'Cambiar a modo claro';
    b.setAttribute('aria-label',msg);b.title=msg;
  }
  if(save!==false){try{localStorage.setItem('tgcf-theme',t)}catch(e){}}
}
function toggleTheme(){setTheme(document.documentElement.getAttribute('data-theme')==='light'?'dark':'light')}
setTheme(document.documentElement.getAttribute('data-theme'),false);
(function(){  /* si no hay elección guardada, seguir los cambios del sistema */
  if(!window.matchMedia)return;
  const mq=window.matchMedia('(prefers-color-scheme: light)');
  const f=function(e){let st=null;try{st=localStorage.getItem('tgcf-theme')}catch(_){}if(st!=='light'&&st!=='dark')setTheme(e.matches?'light':'dark',false)};
  if(mq.addEventListener)mq.addEventListener('change',f);
})();
fillSimMins();minCalc();simCalc();
/* PWA: copia local para uso sin conexión */
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
  window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
}

;

/* ===== INGRESO Y ACADEMIAS · Anexo III (marcas mínimas; flexiones/plancha: mayor o igual; carrera/agilidad/natación: menor o igual) ===== */
const ING=[
 {id:'tropa',s:'Tropa y marinería',n:'Tropa y marinería',d:'Escalas de tropa y marinería.',sw:false,et:['Ingreso','Fin de la fase de formación militar general','Fin de la enseñanza de formación'],
  push:{H:[9,13,15],M:[5,7,8]},plank:{H:[40,44,48],M:[40,44,48]},run:{H:[714,706,690],M:[778,762,754]},agil:{H:[15.4,15.2,15.0],M:[17.1,16.9,16.7]}},
 {id:'cg',s:'Cuerpos Generales / I. Marina',n:'Oficiales y suboficiales · Cuerpos Generales e Inf. de Marina',d:'Escalas de oficiales y de suboficiales de los Cuerpos Generales del Ejército de Tierra, de la Armada, del Ejército del Aire y del Espacio y del Cuerpo de Infantería de Marina. Si el acceso exige titulación universitaria o de técnico superior, las marcas de ingreso son las del curso previo al de incorporación.',sw:true,
  et:['Ingreso (carrera y complemento)','Curso 1.º','Curso 2.º','Curso 3.º','Curso 4.º','Curso 5.º'],
  push:{H:[18,20,22,24,26,28],M:[10,12,13,14,15,16]},plank:{H:[44,48,52,56,60,64],M:[44,48,52,56,60,64]},
  run:{H:[610,594,576,562,546,530],M:[674,656,642,626,610,594]},agil:{H:[15.0,14.8,14.6,14.4,14.2,14.0],M:[16.7,16.5,16.3,16.1,15.9,15.7]},
  swim:{H:[60,59,58,56,55,54],M:[68,67,66,64,63,62]}},
 {id:'int',s:'Intendencia / Ing. Armada',n:'Oficiales · Intendencia e Ingenieros de la Armada',d:'Escalas de oficiales de los Cuerpos de Intendencia del Ejército de Tierra, de la Armada y del Ejército del Aire y del Espacio, y escala de oficiales de los Cuerpos de Ingenieros de la Armada. Para militar de complemento se exigen las mismas marcas que para militar de carrera. Nota: el BOE imprime la carrera del curso 2.º como «10,42´´» y «11,22´´»; aquí se interpreta como 10´42´´ y 11´22´´.',sw:true,
  et:['Ingreso','Curso 1.º','Curso 2.º'],
  push:{H:[9,13,14],M:[6,7,7]},plank:{H:[44,50,52],M:[44,50,52]},run:{H:[698,666,642],M:[722,706,682]},agil:{H:[15.6,15.4,15.3],M:[17.0,16.9,16.8]},
  swim:{H:[82,81,72],M:[95,94,80]}},
 {id:'cc',s:'Ingenieros, Jurídico, Sanidad…',n:'Oficiales · Ingenieros Politécnicos, Jurídico, Intervención, Sanidad y Músicas',d:'Oficiales (y escala técnica) de Ingenieros Politécnicos del ET y del EA, escala técnica de los Cuerpos de Ingenieros de la Armada, oficiales de los Cuerpos Jurídico Militar y Militar de Intervención, oficiales y oficiales enfermeros del Cuerpo Militar de Sanidad, y oficiales y suboficiales del Cuerpo de Músicas Militares. Para militar de complemento se exigen las mismas marcas que para militar de carrera. En los centros de formación de los Cuerpos Comunes hay que alcanzar los niveles de aptitud física de egreso una sola vez a lo largo del curso académico y, al menos, un mes antes de la fecha prevista de finalización de los planes de estudios.',sw:true,
  et:['Ingreso','Fin del periodo de formación (1 año)'],
  push:{H:[9,13],M:[6,7]},plank:{H:[44,50],M:[44,50]},run:{H:[698,666],M:[722,706]},agil:{H:[15.6,15.4],M:[17.0,16.9]},
  swim:{H:[82,79],M:[95,94]}},
 {id:'med',s:'Sanidad · Medicina',n:'Oficiales Sanidad · Medicina (ingreso sin titulación)',d:'Ingreso sin exigencia de titulación universitaria y superación de los planes de estudios para el acceso a la escala de oficiales del Cuerpo Militar de Sanidad, especialidad fundamental Medicina. Para quienes acceden con créditos adquiridos, las marcas de ingreso son las del curso previo al de incorporación.',sw:true,
  et:['Ingreso','Curso 1.º','Curso 2.º','Curso 3.º','Curso 4.º','Curso 5.º','Curso 6.º'],
  push:{H:[14,15,16,17,18,18,18],M:[7,8,9,10,11,11,11]},plank:{H:[44,48,52,56,60,60,60],M:[44,48,52,56,60,60,60]},
  run:{H:[642,626,610,594,586,586,586],M:[706,690,674,656,650,650,650]},agil:{H:[15.6,15.4,15.2,15.0,14.8,14.8,14.8],M:[16.9,16.8,16.7,16.6,16.5,16.5,16.5]},
  swim:{H:[71,70,69,68,67,67,67],M:[81,80,79,78,77,77,77]}},
 {id:'m45',s:'Promoción interna +45 años',n:'Promoción interna y cambio de cuerpo · mayores de 45 años',d:'Mayores de 45 años en promoción interna y promoción para cambio de cuerpo, para el ingreso y los cursos de las escalas de los Cuerpos Generales e Infantería de Marina (hasta el curso 5.º) y de Medicina sin titulación (hasta el curso 6.º). No incluye circuito de agilidad. Los menores de 45 usan las tablas de su escala. Con titulación universitaria o de técnico superior, el ingreso usa las marcas del curso previo al de incorporación.',sw:true,noAg:true,
  et:['Ingreso','Curso 1.º','Curso 2.º','Curso 3.º','Curso 4.º','Curso 5.º','Curso 6.º'],
  push:{H:[9,11,13,15,17,18,18],M:[7,8,9,10,10,11,11]},plank:{H:[44,48,52,56,56,56,56],M:[44,48,52,56,56,56,56]},
  run:{H:[656,650,640,630,620,610,610],M:[706,690,674,666,650,650,650]},
  swim:{H:[82,79,72,65,65,65,65],M:[95,90,80,70,70,70,70]}},
 {id:'perm',s:'Servicio permanente (puntos)',n:'Acceso a servicio permanente · complemento y tropa (puntos)',d:'Fases selectivas para el acceso a una relación de servicios de carácter permanente de los militares de complemento (Ley 17/1999) y de tropa y marinería. Cada prueba da de 0 a 5 puntos, con un máximo de 15 en total. En los límites que el BOE repite (55 flexiones en hombres, 37 en mujeres) se aplica la banda de menos puntos.',sw:false,pts:true}
];
const PTS={
 H:{push:['+55','44-55','34-43','24-33','11-23','0-10'],plank:['+4:00','4:00-2:40','2:39-1:25','1:24-0:40','0:39-0:25','-0:25'],run:['-6:51','6:51-8:10','8:11-9:30','9:31-10:50','10:51-12:10','+12:10'],agil:['-12,8','12,8-13,7','13,8-14,8','14,9-15,2','15,3-16,2','+16,2']},
 M:{push:['+37','30-37','22-29','14-21','6-13','0-5'],plank:['+4:00','4:00-2:40','2:39-1:25','1:24-0:40','0:39-0:25','-0:25'],run:['-7:55','7:55-9:14','9:15-10:34','10:35-11:54','11:55-13:54','+13:54'],agil:['-14,1','14,1-14,8','14,9-15,8','15,9-16,8','16,9-17,8','+17,8']}
};
/* umbrales: puntos 5..1 (el resto, 0). push/plank: mínimo; run/agil: máximo (5 = estrictamente menor) */
const PTL={
 H:{push:[56,44,34,24,11],plank:[241,160,85,40,25],run:[411,490,570,650,730],agil:[12.8,13.7,14.8,15.2,16.2]},
 M:{push:[38,30,22,14,6],plank:[241,160,85,40,25],run:[475,554,634,714,834],agil:[14.1,14.8,15.8,16.8,17.8]}
};
function ptsOf(s,t,v){
  const L=PTL[s][t];
  if(t==='push'||t==='plank'){for(let k=0;k<5;k++)if(v>=L[k])return 5-k;return 0}
  if(v<L[0])return 5;
  for(let k=1;k<5;k++)if(v<=L[k])return 5-k;
  return 0;
}
function fmtSw(x){return x>=60?Math.floor(x/60)+':'+String(x%60).padStart(2,'0'):x+' s'}
let ingMode='acad';
function ingFillGroups(){
  const gs=document.getElementById('igrp');const prev=gs.value;
  while(gs.firstChild)gs.removeChild(gs.firstChild);
  ING.filter(g=>g.id!=='m45'&&g.id!=='perm').forEach(g=>{const o=document.createElement('option');o.value=g.id;o.textContent=g.s||g.n;gs.appendChild(o)});
  if(ING.some(g=>g.id===prev&&g.id!=='m45'&&g.id!=='perm'))gs.value=prev;
}
function ingInit(){
  const gs=document.getElementById('igrp');
  if(!gs.options.length)ingFillGroups();
  ingFillEt();
}
function etShort(t){
  return t.replace('Ingreso (carrera y complemento)','Ingreso').replace('Fin de la fase de formación militar general','Fin formación militar general').replace('Fin de la enseñanza de formación','Fin enseñanza de formación').replace('Fin del periodo de formación (1 año)','Fin del año de formación');
}
function ingG(){
  if(ingMode==='pi')return ING.find(x=>x.id==='m45');
  if(ingMode==='perm')return ING.find(x=>x.id==='perm');
  const g=document.getElementById('igrp').value;return ING.find(x=>x.id===g&&x.id!=='m45'&&x.id!=='perm')||ING[0];
}
const MODOS={
  acad:'Marcas para entrar en las academias y para superar cada curso. Elige tu escala o cuerpo y la etapa.',
  pi:'Para mayores de 45 años en promoción interna o cambio de cuerpo. Con menos de 45 años se usan las marcas de tu escala.',
  perm:'Fases selectivas para pasar a servicio permanente (militares de complemento, tropa y marinería). Se puntúa de 0 a 5 por prueba, máximo 15. Depende solo del sexo, no de la edad.'
};
function ingSetMode(m){
  ingMode=m;
  document.querySelectorAll('.ing-mode').forEach(b=>{const on=b.getAttribute('data-mode')===m;b.classList.toggle('active',on);b.setAttribute('aria-checked',on?'true':'false');b.tabIndex=on?0:-1});
  const d=document.getElementById('imodedesc');while(d.firstChild)d.removeChild(d.firstChild);
  d.appendChild(document.createTextNode(MODOS[m]));
  if(m==='perm'){const b=document.createElement('button');b.type='button';b.className='ing-link';b.textContent='Evaluación periódica (por edad y sexo) →';b.addEventListener('click',function(){show('min',document.getElementById('tab-min'));window.scrollTo({top:0,behavior:'smooth'})});d.appendChild(document.createElement('br'));d.appendChild(b)}
  document.getElementById('igrpf').hidden=(m!=='acad');
  (function(){const io=document.getElementById('iout'),tests=document.querySelector('.ing-tests'),ir=document.getElementById('iresult');
    if(!io||!tests||!ir)return;
    if(m==='perm'){ir.parentNode.insertBefore(io,ir.nextSibling)}else{tests.parentNode.insertBefore(io,tests)}
  })();
  ingGroupChange();
}
function ingFillEt(){
  const g=ingG(),es=document.getElementById('iet'),prev=es.selectedIndex;
  while(es.firstChild)es.removeChild(es.firstChild);
  (g.et||[]).forEach((t,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=t;es.appendChild(o)});
  es.selectedIndex=(prev>=0&&prev<(g.et||[]).length)?prev:0;
  const ch=document.getElementById('ietchips');while(ch.firstChild)ch.removeChild(ch.firstChild);
  (g.et||[]).forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.className='chip'+(i===es.selectedIndex?' active':'');b.setAttribute('role','radio');b.setAttribute('aria-checked',i===es.selectedIndex?'true':'false');b.textContent=etShort(t);b.addEventListener('click',function(){es.selectedIndex=i;es.dispatchEvent(new Event('change',{bubbles:true}))});ch.appendChild(b)});
  document.getElementById('iswimbox').style.display=g.sw?'':'none';
  document.getElementById('iagil').closest('.ing-tests>div').style.display=(g.noAg)?'none':'';
  document.getElementById('iet').parentElement.style.display=(g.pts||g.id==='m45')?'none':'';
  document.getElementById('iagef').hidden=(g.id!=='m45');
  const gd=document.getElementById('igrpdesc');while(gd.firstChild)gd.removeChild(gd.firstChild);const gb=document.createElement('b');gb.textContent=g.n;gd.appendChild(gb);gd.appendChild(document.createElement('br'));gd.appendChild(document.createTextNode(g.d));
}
function ingGroupChange(){ingFillEt();document.querySelector('.ing-all').open=(ingMode==='pi');ingCalc()}
function ing45Edad(){const v=parseInt(document.getElementById('iage').value,10);return isFinite(v)?v:NaN}
function ing45Aviso(txt){
  const box=document.getElementById('iout');while(box.firstChild)box.removeChild(box.firstChild);
  const d=document.createElement('div');d.className='note ing-aviso';d.setAttribute('role','status');d.textContent=txt;
  if(!isNaN(ing45Edad())){d.appendChild(document.createElement('br'));const b=document.createElement('button');b.type='button';b.className='ing-link';b.textContent='Ver las marcas de mi escala →';b.addEventListener('click',function(){ingSetMode('acad')});d.appendChild(b)}
  box.appendChild(d);
  const all=document.getElementById('iall');while(all.firstChild)all.removeChild(all.firstChild);
  const out=document.getElementById('iresult');while(out.firstChild)out.removeChild(out.firstChild);
}
function ingKey(s){return s==='F'?'M':'H'}/* en la app M=hombre, F=mujer; en las tablas del Anexo III H=hombre, M=mujer */
function ingMarks(g,s,i){s=ingKey(s);return {push:g.push[s][i],plank:g.plank[s][i],run:g.run[s][i],agil:g.agil?g.agil[s][i]:null,swim:g.sw?g.swim[s][i]:null}}
function ingAll(g,s){
  s=ingKey(s);
  const rows=[['Flexiones (rep.)','push',v=>String(v)],['Plancha','plank',fmtSw],['Carrera 2.000 m','run',fmtSec]];
  if(g.agil)rows.push(['Agilidad (s)','agil',v=>String(v.toFixed(1)).replace('.',',')]);
  if(g.sw)rows.push(['Soltura acuática 50 m','swim',fmtSw]);
  const t=document.createElement('table');
  const hr=t.insertRow();const th0=document.createElement('th');th0.textContent='Prueba';hr.appendChild(th0);
  g.et.forEach(e=>{const th=document.createElement('th');th.textContent=e;hr.appendChild(th)});
  rows.forEach(r=>{const tr=t.insertRow();tr.insertCell().textContent=r[0];g[r[1]][s].forEach(v=>{tr.insertCell().textContent=r[2](v)})});
  const box=document.getElementById('iall');while(box.firstChild)box.removeChild(box.firstChild);box.appendChild(t);
}
function ingCalc(){
  ingInit();
  const g=ingG(),s=document.getElementById('isex').value;
  if(g.pts){ingPtsTable(s);
    /* marcas por defecto: el mínimo para sacar 1 punto según el sexo */
    (function(){const L=PTL[ingKey(s)],set=(id,v)=>{const e=document.getElementById(id);if(e)e.value=v};
      set('ipush',String(L.push[4]));set('iplank',fmtSec(L.plank[4]));set('irun',fmtSec(L.run[4]));set('iagil',L.agil[4].toFixed(1).replace('.',','))})();
const b=document.getElementById('iall');while(b.firstChild)b.removeChild(b.firstChild);document.querySelector('.ing-all').style.display='none';ingCheck();return}
  document.querySelector('.ing-all').style.display='';
  const i=g.id==='m45'?0:(+document.getElementById('iet').value||0);
  if(g.id==='m45'){const ed=ing45Edad();if(!(ed>=45)){ing45Aviso(isNaN(ed)?'Introduce la edad (o el año de nacimiento).':'Con menos de 45 años no se usa esta tabla: se aplican las marcas de tu escala.');return}}
  const m=ingMarks(g,s,i);
  const lbl=g.et[i];
  const defs=[['Flexo-extensiones',m.push+' repeticiones o más',null],['Plancha isométrica',fmtSw(m.plank)+' o más',null],['Carrera 2.000 m',fmtSec(m.run)+' o menos',null]];
  if(m.agil!==null)defs.push(['Circuito agilidad-velocidad',String(m.agil.toFixed(1)).replace('.',',')+' s o menos',null]);
  if(m.swim!==null)defs.push(['Soltura acuática (50 m)',fmtSw(m.swim)+' o menos',null]);
  let html='<table><tr><th>Prueba</th><th>Marca exigida · '+esc(lbl)+'</th></tr>';
  defs.forEach(d=>{html+='<tr><td>'+esc(d[0])+'</td><td>'+esc(d[1])+'</td></tr>'});
  html+='</table>';
  document.getElementById('iout').innerHTML=html;
  ingAll(g,s);
  ingCheck();
}
function ingCheck(){
  const g=ingG(),s=document.getElementById('isex').value,i=(g.pts||g.id==='m45')?0:(+document.getElementById('iet').value||0),m=g.pts?{}:ingMarks(g,s,i);
  const out=document.getElementById('iresult');while(out.firstChild)out.removeChild(out.firstChild);
  if(g.id==='m45'&&!(ing45Edad()>=45))return;
  const items=[];
  const vp=document.getElementById('ipush').value.trim();
  const vpl=document.getElementById('iplank').value.trim(),vr=document.getElementById('irun').value.trim(),va=document.getElementById('iagil').value.trim(),vs=document.getElementById('iswim').value.trim();
  function bad(id,b,msg){const el=document.getElementById(id);el.classList.toggle('bad',b);}
  const pP=vp===''?null:(/^\d+$/.test(vp)&&+vp<=500?+vp:NaN);
  const pPl=vpl===''?null:parseTime(vpl),pR=vr===''?null:parseTime(vr),pA=(va===''||g.noAg)?null:parseAgil(va),pS=(g.sw&&vs!=='')?parseTime(vs):null;
  bad('ipush',pP!==null&&isNaN(pP));bad('iplank',pPl!==null&&(isNaN(pPl)||pPl>3599));bad('irun',pR!==null&&(isNaN(pR)||pR<180||pR>3599));bad('iagil',pA!==null&&(isNaN(pA)||pA<5||pA>60));bad('iswim',pS!==null&&(isNaN(pS)||pS>3599));
  const anyBad=[pP,pPl,pR,pA,pS].some(v=>v!==null&&isNaN(v))||(pPl!==null&&pPl>3599)||(pR!==null&&(pR<180||pR>3599))||(pA!==null&&(pA<5||pA>60))||(pS!==null&&pS>3599);
  if(anyBad){const d=document.createElement('div');d.className='err-banner';d.setAttribute('role','alert');d.appendChild(document.createTextNode('⚠ PARÁMETRO NO VÁLIDO'));const sm=document.createElement('small');sm.textContent='Revisa los campos marcados en rojo.';d.appendChild(sm);out.appendChild(d);return}
  if(g.pts){ingPtsResult(out,ingKey(s),pP,pPl,pR,pA);return}
  const T=[['Flexo-extensiones',pP,v=>v>=m.push,String(m.push)],['Plancha',pPl,v=>v>=m.plank,fmtSw(m.plank)],['Carrera 2.000 m',pR,v=>v<=m.run,fmtSec(m.run)]];
  if(m.agil!==null)T.push(['Agilidad',pA,v=>v<=m.agil,String(m.agil.toFixed(1)).replace('.',',')]);
  if(m.swim!==null)T.push(['Soltura acuática',pS,v=>v<=m.swim,fmtSw(m.swim)]);
  const given=T.filter(t=>t[1]!==null);
  if(!given.length)return;
  const tb=document.createElement('table');const hr=tb.insertRow();['Prueba','Tu marca','Exigido','Resultado'].forEach(x=>{const th=document.createElement('th');th.textContent=x;hr.appendChild(th)});
  let allOk=true;
  const falta=(n,v)=>{if(n==='Flexo-extensiones')return (m.push-v)+' rep.';if(n==='Plancha')return fmtSw(Math.round(m.plank-v));if(n==='Carrera 2.000 m')return fmtSw(Math.round(v-m.run));if(n==='Agilidad')return (v-m.agil).toFixed(1).replace('.',',')+' s';return fmtSw(Math.round(v-m.swim))};
  given.forEach(t=>{const ok=t[2](t[1]);if(!ok)allOk=false;const tr=tb.insertRow();tr.insertCell().textContent=t[0];tr.insertCell().textContent=(t[0]==='Agilidad'?String(t[1]).replace('.',','):(t[0]==='Flexo-extensiones'?String(t[1]):fmtSec(t[1])));tr.insertCell().textContent=t[3];const c=tr.insertCell();c.textContent=ok?'✔ Cumple':'✘ Te falta '+falta(t[0],t[1]);c.className=ok?'ing-ok':'ing-no'});
  out.appendChild(tb);
  const st=document.createElement('div');st.className='status '+(given.length===T.length?(allOk?'':'no'):'');
  if(given.length===T.length){st.textContent=allOk?'APTO · '+g.et[i]:'NO APTO · '+g.et[i];if(!allOk)st.classList.add('no')}
  else{st.textContent='Faltan pruebas por introducir';st.classList.add('pend')}
  out.appendChild(st);
}


function ingPtsTable(s){
  const k=ingKey(s),box=document.getElementById('iout');
  const t=document.createElement('table');const hr=t.insertRow();
  ['Prueba','5 pts','4 pts','3 pts','2 pts','1 pt','0 pts'].forEach(x=>{const th=document.createElement('th');th.textContent=x;hr.appendChild(th)});
  [['Flexiones','push'],['Plancha','plank'],['Carrera 2.000 m','run'],['Agilidad (s)','agil']].forEach(r=>{const tr=t.insertRow();tr.insertCell().textContent=r[0];PTS[k][r[1]].forEach(v=>{tr.insertCell().textContent=v})});
  const w=document.createElement('div');w.className='ing-scroll';w.appendChild(t);
  while(box.firstChild)box.removeChild(box.firstChild);
  box.appendChild(w);
}
function ingPtsResult(out,k,pP,pPl,pR,pA){
  const T=[['Flexo-extensiones',pP,'push',String],['Plancha',pPl,'plank',fmtSec],['Carrera 2.000 m',pR,'run',fmtSec],['Agilidad',pA,'agil',v=>String(v).replace('.',',')]];
  const given=T.filter(t=>t[1]!==null);
  if(!given.length)return;
  const tb=document.createElement('table');const hr=tb.insertRow();['Prueba','Tu marca','Puntos'].forEach(x=>{const th=document.createElement('th');th.textContent=x;hr.appendChild(th)});
  let sum=0;
  given.forEach(t=>{const p=ptsOf(k,t[2],t[1]);sum+=p;const tr=tb.insertRow();tr.insertCell().textContent=t[0];tr.insertCell().textContent=t[3](t[1]);tr.insertCell().textContent=String(p)});
  out.appendChild(tb);
  const st=document.createElement('div');st.className='status';
  st.textContent='PUNTOS · '+Math.min(sum,15)+' / 15'+(given.length<T.length?' (faltan pruebas)':'')+(sum>15?' · tope de 15':'');
  if(given.length<T.length)st.classList.add('pend');
  out.appendChild(st);
}


/* ===== Ritmo medio por km: doble clic / doble toque en la fila de la carrera (pestaña MÍNIMO) ===== */
(function(){
  var out=document.getElementById('minout'),openEl=null,lastFocus=null;
  if(!out)return;
  function fmtPace(sec){ /* sec/km; mitad de segundo se muestra como ,5 */
    var m=Math.floor(sec/60),s=sec-m*60,whole=Math.floor(s),half=(s-whole)>=.5;
    return m+':'+(whole<10?'0':'')+whole+(half?',5':'');
  }
  function close(){
    if(!openEl)return;
    document.removeEventListener('keydown',onKey,true);
    openEl.parentNode&&openEl.parentNode.removeChild(openEl);openEl=null;
    document.documentElement.classList.remove('pop-open');
    if(lastFocus&&lastFocus.focus){try{lastFocus.focus({preventScroll:true})}catch(_){}}
  }
  function onKey(e){
    if(e.key==='Escape'){e.preventDefault();close()}
    else if(e.key==='Tab'&&openEl){e.preventDefault();var b=openEl.querySelector('button');if(b)b.focus()}
  }
  function el(tag,cls,txt){var n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
  function open(row){
    if(openEl)return;
    var raw=(row.getAttribute('data-run')||'').trim(),total=parseTime(raw);
    if(!total||isNaN(total)||total<=0)return;
    lastFocus=row;
    var pace=total/2,kmh=(2/(total/3600)).toFixed(2).replace('.',',');
    var ov=el('div','pop-ov');ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-labelledby','pop-t');
    var box=el('div','pop-box');
    box.appendChild(el('div','pop-kicker','[ RITMO MEDIO ]'));
    var h=el('h3','pop-title','Tiempo medio por km');h.id='pop-t';box.appendChild(h);
    var big=el('div','pop-big');big.appendChild(document.createTextNode(fmtPace(pace)));big.appendChild(el('span','pop-unit',' min/km'));box.appendChild(big);
    box.appendChild(el('div','pop-sub','2.000 m en '+raw+' · '+kmh+' km/h'));
    var tbl=el('div','pop-split');
    [['1.er km',fmtPace(pace)],['2.º km',fmtPace(pace)],['Total',raw]].forEach(function(r){var d=el('div','pop-row');d.appendChild(el('span','',r[0]));d.appendChild(el('b','',r[1]));tbl.appendChild(d)});
    box.appendChild(tbl);
    box.appendChild(el('div','pop-note','Ritmo constante para marcar exactamente el mínimo.'));
    var btn=el('button','pop-close','Cerrar');btn.type='button';btn.addEventListener('click',close);box.appendChild(btn);
    ov.appendChild(box);
    ov.addEventListener('click',function(e){if(e.target===ov)close()});
    document.body.appendChild(ov);openEl=ov;document.documentElement.classList.add('pop-open');
    document.addEventListener('keydown',onKey,true);
    btn.focus({preventScroll:true});
  }
  function rowOf(t){return t&&t.closest?t.closest('.tap-run'):null}
  out.addEventListener('dblclick',function(e){var r=rowOf(e.target);if(r){e.preventDefault();open(r)}});
  out.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('tap-run')){e.preventDefault();open(e.target)}});
  /* doble toque en pantallas táctiles */
  var lt=0,lx=0,ly=0;
  out.addEventListener('touchend',function(e){
    var r=rowOf(e.target);if(!r){lt=0;return}
    var c=e.changedTouches&&e.changedTouches[0],n=Date.now();
    if(c&&n-lt<350&&Math.abs(c.clientX-lx)<28&&Math.abs(c.clientY-ly)<28){lt=0;e.preventDefault();open(r)}
    else{lt=n;if(c){lx=c.clientX;ly=c.clientY}}
  },{passive:false});
})();


/* ===== Edad y año de nacimiento a la vez (MÍNIMO y SIMULACIÓN) =====
   Escribir en uno rellena el otro. Edad = año de referencia − año de nacimiento. La orden se aplica desde 2027. */
(function(){
  /* Año de referencia para calcular la edad a partir del año de nacimiento:
     el año actual, salvo ahora (2026), que se usa 2027 porque la Orden se aplica desde el 1-1-2027.
     Desde 2027 en adelante usa siempre el año en curso. */
  var REF=Math.max(new Date().getFullYear(),2027),AMIN=17,AMAX=65,busy=false;
  var P=[{a:'mage',y:'myear',i:'myinfo'},{a:'sage',y:'syear',i:'syinfo'},{a:'iage',y:'iyear',i:'iyinfo'}];
  function g(id){return document.getElementById(id)}
  function fire(el){busy=true;try{el.dispatchEvent(new Event('input',{bubbles:true}))}finally{busy=false}}
  function fromYear(p){
    var ye=g(p.y),ae=g(p.a),inf=g(p.i),v=ye.value.trim(),bad=false,msg='';
    if(/^\d{4}$/.test(v)){
      var age=REF-parseInt(v,10);
      if(age>=AMIN&&age<=AMAX){ae.value=String(age);msg='Edad en '+REF+': '+age+' años'}
      else{bad=true;ae.value='';msg='Año válido: entre '+(REF-AMAX)+' y '+(REF-AMIN)}
    }else{bad=true;ae.value='';msg=v===''?'Escribe tu año (4 cifras, de '+(REF-AMAX)+' a '+(REF-AMIN)+')':'Año de 4 cifras, entre '+(REF-AMAX)+' y '+(REF-AMIN)}
    ye.classList.toggle('bad',bad);inf.classList.toggle('bad',bad);inf.textContent=msg;fire(ae);
  }
  function fromAge(p){
    var ye=g(p.y),ae=g(p.a),inf=g(p.i),n=parseInt(ae.value,10);
    ye.value=(isFinite(n)&&n>=AMIN&&n<=AMAX)?String(REF-n):'';
    ye.classList.remove('bad');inf.classList.remove('bad');inf.textContent='';
  }
  P.forEach(function(p){try{
    var ye=g(p.y),ae=g(p.a);if(!ye||!ae)return;
    ye.addEventListener('input',function(){ye.value=ye.value.replace(/\D/g,'').slice(0,4);fromYear(p)});
    ae.addEventListener('input',function(){if(!busy)fromAge(p)});
    ae.addEventListener('change',function(){if(!busy)fromAge(p)});
    fromAge(p);
  }catch(err){}});
})();

(function(){try{var e=document.getElementById('iage');if(e){e.addEventListener('input',function(){ingCalc()})}}catch(err){}})();

(function(){try{
  var bs=document.querySelectorAll('.ing-mode');
  bs.forEach(function(b,i){
    b.addEventListener('click',function(){ingSetMode(b.getAttribute('data-mode'))});
    b.addEventListener('keydown',function(e){
      var d=e.key==='ArrowRight'||e.key==='ArrowDown'?1:(e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:0);
      if(!d)return;e.preventDefault();var n=bs[(i+d+bs.length)%bs.length];ingSetMode(n.getAttribute('data-mode'));n.focus();
    });
  });
  ingSetMode('acad');
}catch(err){try{console.error('INGRESO',err)}catch(e){}}})();

/* ===== Eventos (antes en atributos HTML; ahora sin scripts en línea) ===== */
(function(){
  (function(){var el=document.getElementById('themeBtn');if(el)el.addEventListener('click',function(event){(function(){toggleTheme()}).call(el)})})();
  (function(){var el=document.getElementById('tab-min');if(el)el.addEventListener('click',function(event){(function(){show('min',this)}).call(el)})})();
  (function(){var el=document.getElementById('tab-ing');if(el)el.addEventListener('click',function(event){show('ing',el)})})();
  (function(){var g=document.getElementById('igrp');if(g)g.addEventListener('change',ingGroupChange);var e=document.getElementById('iet');if(e)e.addEventListener('change',ingCalc);['ipush','iplank','irun','iagil','iswim'].forEach(function(id){var el=document.getElementById(id);if(el)el.addEventListener('input',function(){if(id!=='ipush')cleanInput(el);ingCheck()})});var h4=document.getElementById('h4'),h5=document.getElementById('h5');if(h4)h4.addEventListener('click',function(){setSex('isex','M',h4,ingCalc)});if(h5)h5.addEventListener('click',function(){setSex('isex','F',h5,ingCalc)})})();
  (function(){var el=document.getElementById('tab-sim');if(el)el.addEventListener('click',function(event){(function(){show('sim',this)}).call(el)})})();
  (function(){var el=document.getElementById('mage');if(el)el.addEventListener('input',function(event){(function(){minCalc()}).call(el)})})();
  (function(){var el=document.getElementById('mage');if(el)el.addEventListener('change',function(event){(function(){minCalc()}).call(el)})})();
  (function(){var el=document.getElementById('h0');if(el)el.addEventListener('click',function(event){(function(){setSex('msex','M',this,minCalc)}).call(el)})})();
  (function(){var el=document.getElementById('h1');if(el)el.addEventListener('click',function(event){(function(){setSex('msex','F',this,minCalc)}).call(el)})})();
  (function(){var el=document.getElementById('sage');if(el)el.addEventListener('input',function(event){(function(){simChange()}).call(el)})})();
  (function(){var el=document.getElementById('sage');if(el)el.addEventListener('change',function(event){(function(){simChange()}).call(el)})})();
  (function(){var el=document.getElementById('h2');if(el)el.addEventListener('click',function(event){(function(){setSex('ssex','M',this,simChange)}).call(el)})})();
  (function(){var el=document.getElementById('h3');if(el)el.addEventListener('click',function(event){(function(){setSex('ssex','F',this,simChange)}).call(el)})})();
  (function(){var el=document.getElementById('push');if(el)el.addEventListener('input',function(event){(function(){simCalc()}).call(el)})})();
  (function(){var el=document.getElementById('plank');if(el)el.addEventListener('input',function(event){(function(){cleanInput(this);simCalc()}).call(el)})})();
  (function(){var el=document.getElementById('agil');if(el)el.addEventListener('input',function(event){(function(){cleanInput(this);simCalc()}).call(el)})})();
  (function(){var el=document.getElementById('run');if(el)el.addEventListener('input',function(event){(function(){cleanInput(this);simCalc()}).call(el)})})();
})();

;/* Onda al pulsar y vibración corta en móvil */
(function(){
  var SEL='.tab,.segbtn,.stepbtn,.theme-btn';
  document.addEventListener('pointerdown',function(e){
    var b=e.target.closest&&e.target.closest(SEL);if(!b)return;
    try{if(navigator.vibrate&&e.pointerType==='touch')navigator.vibrate(8)}catch(_){}
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    var r=b.getBoundingClientRect(),s=document.createElement('span');s.className='rip';
    s.style.left=(e.clientX-r.left)+'px';s.style.top=(e.clientY-r.top)+'px';
    b.appendChild(s);setTimeout(function(){if(s.parentNode)s.parentNode.removeChild(s)},650);
  },true);
})();

/* ===== Reloj: HH:MM DD/MM/AAAA (cabecera, versión web) ===== */
;(function(){
  var box=document.getElementById('reloj');
  if(!box)return;
  function p2(n){return (n<10?'0':'')+n}
  function tick(){
    if(document.hidden)return;
    var d=new Date();
    var t=p2(d.getHours())+':'+p2(d.getMinutes())+'\u2003'+p2(d.getDate())+'/'+p2(d.getMonth()+1)+'/'+d.getFullYear();
    if(box.textContent!==t)box.textContent=t;
  }
  /* solo cambia cada minuto: despertar justo al cambio de minuto (no cada segundo) */
  function loop(){tick();setTimeout(loop,60000-(Date.now()%60000)+30)}
  loop();document.addEventListener('visibilitychange',tick);
})();

/* ===== Nieve navideña =====
   Se activa sola CADA AÑO desde el 15 de diciembre hasta el 6 de enero, ambos días incluidos
   (según la hora de Madrid). Fuera de esas fechas no se carga nada.
   Para probarla en cualquier fecha: añadir ?nieve=1 al final de la dirección. */
(function(){
  var INICIO='12-15',FIN='01-06'; /* MM-DD, los dos incluidos */
  function hoy(){try{return new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Madrid'})}catch(e){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}}
  function enFechas(md){return md>=INICIO||md<=FIN} /* el periodo cruza el fin de año: 15-dic..31-dic o 01-ene..06-ene */
  var forzar=/[?&]nieve=1\b/.test(location.search);
  var h=hoy();
  if(!forzar&&!enFechas(h.slice(5)))return;
  var root=document.documentElement;root.classList.add('nevado');
  /* versión navideña del logo, del título de la cabecera y de los iconos de la pestaña */
  (function(){
    var lg=document.querySelector('.brand-mark img');if(lg)lg.src='icons/logo-navidad-264.webp?v=2';
    var tt=document.querySelector('.brand-title');if(tt){tt.src='icons/titulo-navidad.webp?v=2';tt.width=420;tt.height=203}
    var ls=document.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"]');
    for(var i=0;i<ls.length;i++){var l=ls[i],sz=l.getAttribute('sizes');
      if(l.rel==='apple-touch-icon')l.href='icons/navidad-180.png?v=1';
      else if(sz==='192x192')l.href='icons/navidad-192.png?v=1';
      else l.href='icons/navidad-32.png?v=1'}
  })();
  /* triple clic / triple toque en el título navideño: cartel de felicitación
     (del 15 al 31 de diciembre: Navidad; del 1 al 6 de enero: Año Nuevo) */
  (function(){
    var n=0,t0=0,ov=null;
    function el(tag,cls,txt){var x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x}
    function cerrar(){if(!ov)return;document.removeEventListener('keydown',tecla,true);if(ov.parentNode)ov.parentNode.removeChild(ov);ov=null;root.classList.remove('pop-open')}
    function tecla(e){if(e.key==='Escape'){e.preventDefault();cerrar()}}
    function saludo(){
      if(ov)return;
      var anio=parseInt(h.slice(0,4),10),nuevo=h.slice(5)<='01-06'&&!(forzar&&h.slice(5)>'01-06'&&h.slice(5)<'12-15');
      var tit=nuevo?'¡Feliz Año Nuevo!':'¡Feliz Navidad!';
      var sub=nuevo?'Que '+anio+' venga cargado de buenas marcas y de aprobados.':'Que disfrutes de estas fiestas. ¡Y a seguir entrenando!';
      ov=el('div','pop-ov');ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-labelledby','pop-fiesta-t');
      var box=el('div','pop-box pop-fiesta');
      box.appendChild(el('div','pop-kicker','[ TGCF ]'));
      box.appendChild(el('div','pop-copos','❄ ✦ ❄'));
      var t=el('h3','pop-fiesta-tit',tit);t.id='pop-fiesta-t';box.appendChild(t);
      box.appendChild(el('div','pop-note pop-fiesta-sub',sub));
      var x=el('button','pop-x','✕');x.type='button';x.setAttribute('aria-label','Cerrar');box.appendChild(x);
      var t1=Date.now();
      function tocar(e){if(Date.now()-t1<350)return;cerrar()}
      ov.appendChild(box);ov.addEventListener('click',tocar);
      document.body.appendChild(ov);root.classList.add('pop-open');document.addEventListener('keydown',tecla,true);x.focus({preventScroll:true});
    }
    document.addEventListener('click',function(e){
      var x=e.target;if(!x||!x.classList||!x.classList.contains('brand-title'))return;
      var now=Date.now();n=(now-t0<700)?n+1:1;t0=now;
      if(n>=3){n=0;saludo()}
    });
  })();
  /* capas de nieve sobre la cabecera, las pestañas y cada tarjeta */
  var nvN=0;
  function capas(){
    var els=document.querySelectorAll('.app-header,.card');
    for(var i=0;i<els.length;i++){
      var e=els[i];
      if(e.querySelector(':scope>.nieve-cap'))continue;
      var c=document.createElement('div');c.className='nieve-cap nv'+(e.classList.contains('app-header')?0:1+(nvN++%5));c.setAttribute('aria-hidden','true');
      e.appendChild(c);
    }
  }
  capas();
  var mo=window.MutationObserver&&new MutationObserver(function(){capas()});
  if(mo)mo.observe(document.body,{childList:true,subtree:true});
  /* copos que caen */
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var cv=document.createElement('canvas');cv.className='nieve-lienzo';cv.setAttribute('aria-hidden','true');
  document.body.appendChild(cv);
  var cx=cv.getContext('2d');if(!cx)return;
  var W=0,H=0,dpr=1,fl=[],raf=0,t0=0;
  function medir(){
    dpr=Math.min(window.devicePixelRatio||1,2);W=innerWidth;H=innerHeight;
    cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cx.setTransform(dpr,0,0,dpr,0,0);
    var n=Math.round(Math.min(90,Math.max(28,W/14)));
    while(fl.length<n)fl.push(nuevo(true));
    if(fl.length>n)fl.length=n;
  }
  function nuevo(ini){
    var r=1.2+Math.random()*3.2;
    return{x:Math.random()*W,y:ini?Math.random()*H:-8,r:r,v:18+r*11+Math.random()*14,a:Math.random()*6.28,s:.4+Math.random()*1.1,d:6+Math.random()*16,o:.5+Math.random()*.5};
  }
  function pintar(t){
    raf=requestAnimationFrame(pintar);
    var dt=Math.min(.05,(t-t0)/1000||.016);t0=t;
    cx.clearRect(0,0,W,H);
    var claro=root.getAttribute('data-theme')==='light';
    for(var i=0;i<fl.length;i++){
      var f=fl[i];
      f.y+=f.v*dt;f.a+=f.s*dt;f.x+=Math.sin(f.a)*f.d*dt;
      if(f.y>H+8){fl[i]=f=nuevo(false);f.x=Math.random()*W}
      cx.globalAlpha=f.o;cx.beginPath();cx.arc(f.x,f.y,f.r,0,6.2832);
      cx.fillStyle=claro?'#ffffff':'#eaf6ff';cx.fill();
      if(claro){cx.lineWidth=.8;cx.strokeStyle='rgba(110,160,205,.75)';cx.stroke()}
    }
    cx.globalAlpha=1;
  }
  function parar(){if(raf){cancelAnimationFrame(raf);raf=0}}
  function seguir(){if(!raf&&!document.hidden){t0=performance.now();raf=requestAnimationFrame(pintar)}}
  document.addEventListener('visibilitychange',function(){document.hidden?parar():seguir()});
  var rz=0;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(medir,150)});
  medir();seguir();
})();

/* ===== Campos numéricos: solo cifras válidas, rango visible y ajuste al rango ===== */
(function(){try{
  const REFY=Math.max(new Date().getFullYear(),2027);
  const C={
    mage:{t:'int',min:17,max:65,age:1},sage:{t:'int',min:17,max:65,age:1},iage:{t:'int',min:17,max:65,age:1},
    myear:{t:'int',min:REFY-65,max:REFY-17,yr:1},syear:{t:'int',min:REFY-65,max:REFY-17,yr:1},iyear:{t:'int',min:REFY-65,max:REFY-17,yr:1},
    push:{t:'int',min:0,max:73},plank:{t:'time',min:0,max:315},run:{t:'time',min:386,max:1014},agil:{t:'dec',min:11.6,max:19},
    ipush:{t:'int',min:0,max:99},iplank:{t:'time',min:0,max:360},irun:{t:'time',min:300,max:1200},iagil:{t:'dec',min:11.6,max:20},iswim:{t:'time',min:30,max:180}
  };
  const OK={int:/^[0-9]$/,time:/^[0-9:.,]$/,dec:/^[0-9.,]$/};
  const f1=x=>x.toFixed(1).replace('.',',');
  const lim=(c,v)=>c.t==='time'?fmtSec(v):(c.t==='dec'?f1(v):String(v));
  function txt(id,c){
    if(c.age)return null;
    if(c.yr)return 'Año de nacimiento: de '+c.min+' a '+c.max;
    if(c.t==='int')return 'De '+c.min+' a '+c.max;
    if(c.t==='time')return 'De '+lim(c,c.min)+' a '+lim(c,c.max)+' (min:seg)';
    return 'De '+lim(c,c.min)+' a '+lim(c,c.max)+' segundos';
  }
  function sane(el,c){
    let v=el.value.replace(c.t==='int'?/[^0-9]/g:(c.t==='time'?/[^0-9:.,]/g:/[^0-9.,]/g),'');
    if(c.t!=='int'){let seen=false;v=v.replace(/[.,:]/g,m=>seen?'':(seen=true,m))}
    if(v!==el.value)el.value=v;
  }
  Object.keys(C).forEach(function(id){
    const el=document.getElementById(id),c=C[id];if(!el)return;
    el.setAttribute('autocapitalize','off');el.setAttribute('spellcheck','false');
    el.addEventListener('beforeinput',function(e){
      if(e.inputType&&e.inputType.indexOf('delete')===0)return;
      if(e.data&&!Array.from(e.data).every(ch=>OK[c.t].test(ch)))e.preventDefault();
    });
    el.addEventListener('keydown',function(e){
      if(e.ctrlKey||e.metaKey||e.altKey||e.key.length!==1)return;
      if(!OK[c.t].test(e.key))e.preventDefault();
    });
    if(el.type!=='number')el.addEventListener('input',function(){sane(el,c)});
    /* rango visible */
    const t=txt(id,c);if(!t||c.yr)return;
    const anchor=el.closest('.stepwrap')||el;
    const h=document.createElement('div');h.className='rango';h.id='rango-'+id;h.textContent=t;
    anchor.parentNode.insertBefore(h,anchor.nextSibling);
    function flash(m,cls){h.textContent=m;h.className='rango '+cls;clearTimeout(h._t);if(cls==='ajust')h._t=setTimeout(function(){h.textContent=t;h.className='rango'},3000)}
    if(c.yr)return;
    el.addEventListener('change',function(){
      const raw=String(el.value).trim();if(raw==='')return;
      let v=c.t==='time'?parseTime(raw):(c.t==='dec'?parseAgil(raw):(/^\d+$/.test(raw)?parseInt(raw,10):NaN));
      if(isNaN(v)){flash(c.t==='time'?'Formato no válido. Usa min:seg, por ejemplo 2:30':'Número no válido. '+t,'mal');return}
      let nv=Math.min(c.max,Math.max(c.min,v)),adj=nv!==v;
      if(c.t==='dec')nv=Math.round(nv*10)/10;
      const s=lim(c,nv);
      if(el.value!==s||adj){el.value=s;el.dispatchEvent(new Event('input',{bubbles:true}))}
      if(adj)flash((v<c.min?'Mínimo permitido: ':'Máximo permitido: ')+lim(c,nv)+' (ajustado)','ajust');else{h.textContent=t;h.className='rango'}
    });
  });
  /* edad / año: una sola línea de rango bajo el par */
  [['mage','myear'],['sage','syear'],['iage','iyear']].forEach(function(p){
    const a=document.getElementById(p[0]),y=document.getElementById(p[1]);if(!a||!y)return;
    const pair=a.closest('.agepair');if(!pair)return;
    const h=document.createElement('div');h.className='rango';
    h.textContent='Edad: de 17 a 65 años · Año de nacimiento: de '+C[p[1]].min+' a '+C[p[1]].max+' (la edad que tendrás en '+REFY+')';
    pair.parentNode.insertBefore(h,pair.nextSibling);
  });
}catch(e){}})();

/* ===== Modo nevado: rayo azul sobre el botón de sexo seleccionado ===== */
(function(){try{
  var forzado=/[?&]rayo=1/.test(location.search);
  if(!forzado&&window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var root=document.documentElement;
  var cv=null,cx=null,dpr=1,activo=false,timer=0;
  function crea(){
    cv=document.createElement('canvas');cv.className='rayo-lienzo';cv.setAttribute('aria-hidden','true');
    document.body.appendChild(cv);cx=cv.getContext('2d');ajusta();
  }
  function ajusta(){
    if(!cv)return;dpr=Math.min(window.devicePixelRatio||1,2);
    cv.width=Math.round(innerWidth*dpr);cv.height=Math.round(innerHeight*dpr);
    cx.setTransform(dpr,0,0,dpr,0,0);
  }
  window.addEventListener('resize',ajusta);
  function objetivo(){
    var l=document.querySelectorAll('.segbtn.active'),v=[];
    for(var i=0;i<l.length;i++){
      var r=l[i].getBoundingClientRect();
      if(r.width>10&&r.height>10&&r.bottom>0&&r.top<innerHeight&&l[i].getClientRects().length)v.push(l[i]);
    }
    return v.length?v[Math.floor(Math.random()*v.length)]:null;
  }
  function perim(r,t){ /* punto sobre el perímetro del botón, t en [0,1) */
    t=((t%1)+1)%1;var P=2*(r.width+r.height),d=t*P;
    if(d<r.width)return[r.left+d,r.top];d-=r.width;
    if(d<r.height)return[r.right,r.top+d];d-=r.height;
    if(d<r.width)return[r.right-d,r.bottom];d-=r.width;
    return[r.left,r.bottom-d];
  }
  function trazo(r,t0,P){
    var a=perim(r,t0),b=perim(r,t0+P.dir*P.span*(0.85+Math.random()*0.3));
    var pasos=[a];
    for(var w=0;w<P.way;w++)pasos.push([r.left+r.width*(0.1+Math.random()*0.8),r.top+r.height*(0.1+Math.random()*0.8)]);
    pasos.push(b);
    var pts=[a];
    for(var s=0;s<pasos.length-1;s++){
      var p=pasos[s],q=pasos[s+1],dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy)||1,n=Math.max(3,Math.round(L/P.paso)),nx=-dy/L,ny=dx/L;
      for(var i2=1;i2<=n;i2++){
        var f=i2/n,j=(i2===n)?0:(Math.random()-0.5)*r.height*P.jit;
        var kink=Math.random()<P.kink?(Math.random()-0.5)*18:0;
        pts.push([p[0]+dx*f+nx*j+kink,p[1]+dy*f+ny*j+(Math.random()<P.kink?(Math.random()-0.5)*8:0)]);
      }
    }
    return pts;
  }
  function pinta(pts,alfa,g){
    function ruta(){cx.beginPath();cx.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++)cx.lineTo(pts[i][0],pts[i][1])}
    cx.lineJoin='round';cx.lineCap='round';
    cx.globalAlpha=alfa*0.4;cx.strokeStyle='#7fdcff';cx.lineWidth=14*g;ruta();cx.stroke();
    cx.globalAlpha=alfa;cx.strokeStyle='#a6f0ff';cx.lineWidth=6.2*g;ruta();cx.stroke();
    cx.globalAlpha=alfa;cx.strokeStyle='#ffffff';cx.lineWidth=2.4*g;ruta();cx.stroke();
    cx.globalAlpha=1;
  }
  function rnd(a,b){return a+Math.random()*(b-a)}
  /* el rayo vive DENTRO del botón (un lienzo hijo): se mueve con él al desplazar y nunca se sale */
  function descarga(){
    if((!forzado&&!root.classList.contains('nevado'))||document.hidden){espera();return}
    var el=objetivo();if(!el){espera();return}
    var lz=document.createElement('canvas');lz.className='rayo-boton';lz.setAttribute('aria-hidden','true');
    var d=Math.min(window.devicePixelRatio||1,2),W=el.clientWidth,H=el.clientHeight;
    lz.width=Math.round(W*d);lz.height=Math.round(H*d);
    el.appendChild(lz);var c2=lz.getContext('2d');c2.setTransform(d,0,0,d,0,0);
    cx=c2;
    var P={n:Math.round(rnd(9,20)),dt:rnd(55,115),dir:Math.random()<.5?-1:1,span:rnd(0.14,0.55),
           way:Math.floor(rnd(0,4)),jit:rnd(0.35,0.95),kink:rnd(0.06,0.34),paso:rnd(6,14),g:rnd(0.9,1.35),
           avance:rnd(0.04,0.17),parpadeo:Math.random()<.4};
    var i=0,t0=Math.random();
    function fin(){if(lz.parentNode)lz.parentNode.removeChild(lz);espera()}
    (function frame(){
      if(i>=P.n||!el.isConnected||!el.classList.contains('active')){fin();return}
      c2.clearRect(0,0,W,H);
      var alfa=1-Math.pow(i/P.n,1.6)*0.75;
      if(P.parpadeo&&Math.random()<.22)alfa*=0.35;
      var pts=trazo({left:0,right:W,top:0,bottom:H,width:W,height:H},t0+P.dir*i*P.avance,P);
      cx=c2;pinta(pts,alfa,P.g*0.8);
      i++;timer=setTimeout(frame,P.dt*rnd(0.7,1.3));
    })();
  }
  function espera(){clearTimeout(timer);timer=setTimeout(descarga,Math.random()<.3?rnd(120,350):rnd(450,1300))}
  espera();
}catch(e){}})();

/* ===== Chispas al pulsar un botón ===== */
(function(){try{
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches&&!/[?&]chispas=1/.test(location.search))return;
  var cv=null,cx=null,dpr=1,ps=[],raf=0,ult=0;
  var SEL='button,[role="tab"],[role="radio"],[role="button"],.segbtn,.chip,.ing-mode,.tab';
  function crea(){
    cv=document.createElement('canvas');cv.className='chispas-lienzo';cv.setAttribute('aria-hidden','true');
    document.body.appendChild(cv);cx=cv.getContext('2d');ajusta();
  }
  function ajusta(){
    if(!cv)return;dpr=Math.min(window.devicePixelRatio||1,2);
    cv.width=Math.round(innerWidth*dpr);cv.height=Math.round(innerHeight*dpr);cx.setTransform(dpr,0,0,dpr,0,0);
  }
  window.addEventListener('resize',ajusta);
  function paleta(){
    return document.documentElement.classList.contains('nevado')
      ?['#ffffff','#c9f4ff','#8fe3ff','#e8fbff']
      :['#fff7d6','#f3e3a0','#e2d287','#ffffff','#c9d889'];
  }
  function rafaga(x,y){
    if(!cv)crea();
    var col=paleta(),n=16+Math.floor(Math.random()*11);
    for(var i=0;i<n;i++){
      var ang=Math.random()*Math.PI*2,v=130+Math.random()*260;
      ps.push({x:x,y:y,vx:Math.cos(ang)*v,vy:Math.sin(ang)*v-60,vida:0,dur:380+Math.random()*420,
               c:col[Math.floor(Math.random()*col.length)],g:1+Math.random()*1.6});
    }
    if(ps.length>220)ps.splice(0,ps.length-220);
    if(!raf){ult=performance.now();raf=requestAnimationFrame(paso)}
  }
  function paso(t){
    var dt=Math.min((t-ult)/1000,0.05);ult=t;
    cx.clearRect(0,0,innerWidth,innerHeight);
    cx.lineCap='round';
    for(var i=ps.length-1;i>=0;i--){
      var p=ps[i];p.vida+=dt*1000;
      if(p.vida>=p.dur){ps.splice(i,1);continue}
      var px=p.x,py=p.y;
      p.vy+=620*dt;p.vx*=0.985;p.x+=p.vx*dt;p.y+=p.vy*dt;
      var a=1-p.vida/p.dur;
      cx.globalAlpha=a*0.45;cx.strokeStyle=p.c;cx.lineWidth=p.g*3.2;
      cx.beginPath();cx.moveTo(px-p.vx*0.018,py-p.vy*0.018);cx.lineTo(p.x,p.y);cx.stroke();
      cx.globalAlpha=a;cx.lineWidth=p.g*1.3;cx.strokeStyle='#fff';
      cx.beginPath();cx.moveTo(px-p.vx*0.012,py-p.vy*0.012);cx.lineTo(p.x,p.y);cx.stroke();
    }
    cx.globalAlpha=1;
    if(ps.length&&!document.hidden)raf=requestAnimationFrame(paso);
    else{raf=0;ps.length=0;cx.clearRect(0,0,innerWidth,innerHeight)}
  }
  document.addEventListener('pointerdown',function(e){
    var el=e.target&&e.target.closest?e.target.closest(SEL):null;
    if(!el||el.disabled||el.getAttribute('aria-disabled')==='true')return;
    rafaga(e.clientX,e.clientY);
  },true);
  document.addEventListener('keydown',function(e){
    if(e.key!=='Enter'&&e.key!==' ')return;
    var el=document.activeElement;if(!el||!el.matches||!el.matches(SEL)||el.disabled)return;
    var r=el.getBoundingClientRect();rafaga(r.left+r.width/2,r.top+r.height/2);
  },true);
}catch(e){}})();


/* ===== Pantalla de carga: se retira cuando todo está listo ===== */
(function(){try{
  var c=document.getElementById('carga');if(!c)return;
  var t0=(window.performance&&performance.now)?performance.now():0,hecho=false;
  function quita(){
    if(hecho)return;hecho=true;
    var resto=Math.max(0,450-(((window.performance&&performance.now)?performance.now():0)-t0));
    setTimeout(function(){c.classList.add('listo');setTimeout(function(){if(c.parentNode)c.parentNode.removeChild(c)},600)},resto);
  }
  if(document.readyState==='complete')quita();else window.addEventListener('load',quita);
  setTimeout(quita,3500);
}catch(e){var c2=document.getElementById('carga');if(c2)c2.style.display='none'}})();
