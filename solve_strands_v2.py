import time
import random

ROWS = 8
COLS = 6
WORDS = ["VAISHVI", "LEADER", "KIND", "WITTY", "DAGOAT", "STRONG", "SMART", "BOLD", "VOICE"]

def is_winding(path):
    visited_middle = any(r in [3, 4] for r, c in path)
    if not visited_middle: return False
    
    for i in range(len(path) - 2):
        if path[i][0] == 0 and path[i+1][0] == 0 and path[i+2][0] == 0: return False
        if path[i][0] == 7 and path[i+1][0] == 7 and path[i+2][0] == 7: return False
        if path[i][1] == 0 and path[i+1][1] == 0 and path[i+2][1] == 0: return False
        if path[i][1] == 5 and path[i+1][1] == 5 and path[i+2][1] == 5: return False
        
    dirs = []
    for i in range(len(path) - 1):
        dirs.append((path[i+1][0] - path[i][0], path[i+1][1] - path[i][1]))
    changes = 0
    for i in range(len(dirs) - 1):
        if dirs[i] != dirs[i+1]:
            changes += 1
    if changes < 2: return False
    
    return True

def solve():
    words = ["VAISHVI"] + sorted(WORDS[1:], key=len, reverse=True)
    grid = [['' for _ in range(COLS)] for _ in range(ROWS)]
    used = [[False for _ in range(COLS)] for _ in range(ROWS)]
    paths = {}
    
    start_time = time.time()
    
    def search(word_idx):
        if time.time() - start_time > 20: return False
        if word_idx == len(words): return True
        
        word = words[word_idx]
        is_spangram = (word == "VAISHVI")
        
        empty_cells = []
        for r in range(ROWS):
            for c in range(COLS):
                if not used[r][c]:
                    if is_spangram:
                        if c == 0 or c == COLS - 1: empty_cells.append((r, c))
                    else:
                        empty_cells.append((r, c))
                        
        for r, c in empty_cells:
            if place_word(word, 0, r, c, is_spangram, []): return True
        return False
        
    def place_word(word, char_idx, r, c, is_spangram, current_path):
        current_path.append((r, c))
        used[r][c] = True
        grid[r][c] = word[char_idx]
        
        if char_idx == len(word) - 1:
            valid = True
            if is_spangram:
                start_c = current_path[0][1]
                end_c = current_path[-1][1]
                if not ((start_c == 0 and end_c == COLS-1) or (start_c == COLS-1 and end_c == 0)):
                    valid = False
                if valid and not is_winding(current_path):
                    valid = False
            
            if valid:
                paths[word] = list(current_path)
                if search(words.index(word) + 1): return True
                del paths[word]
        else:
            nbrs = []
            for dr in [-1, 0, 1]:
                for dc in [-1, 0, 1]:
                    if dr == 0 and dc == 0: continue
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < ROWS and 0 <= nc < COLS and not used[nr][nc]:
                        nbrs.append((nr, nc))
            
            def count_empty_nbrs(nr, nc):
                cnt = 0
                for dr in [-1, 0, 1]:
                    for dc in [-1, 0, 1]:
                        if dr == 0 and dc == 0: continue
                        nnr, nnc = nr + dr, nc + dc
                        if 0 <= nnr < ROWS and 0 <= nnc < COLS and not used[nnr][nnc]:
                            if (nnr, nnc) != (r, c): cnt += 1
                return cnt
            
            nbrs.sort(key=lambda x: count_empty_nbrs(x[0], x[1]))
            
            for nr, nc in nbrs:
                if place_word(word, char_idx + 1, nr, nc, is_spangram, current_path): return True
                    
        used[r][c] = False
        grid[r][c] = ''
        current_path.pop()
        return False

    if search(0):
        print("FOUND SOLUTION")
        grid_letters = []
        for r in range(ROWS):
            for c in range(COLS): grid_letters.append(grid[r][c])
        print("GRID_LETTERS =", [ch for ch in grid_letters])
        print("WORD_PATHS = {")
        for w, p in paths.items():
            indices = [r * COLS + c for r, c in p]
            print(f"  '{w}': {indices},")
        print("}")
    else:
        print("NO SOLUTION FOUND")

solve()
