// Prototype console corrigé : nombre aléatoire + compteur incrémenté au bon moment.
#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main(void)
{
    srand((unsigned) time(NULL));          // graine différente à chaque lancement
    int target = rand() % 100 + 1;         // nombre entre 1 et 100
    int input = -1, counter = 0;

    printf("J'ai choisi un nombre entre 1 et 100.\n");
    while (input != target)
    {
        printf("Ton nombre : ");
        if (scanf("%d", &input) != 1)      // saisie non numérique : on vide la ligne
        {
            int c;
            while ((c = getchar()) != '\n' && c != EOF) {}
            if (c == EOF) return 1;
            continue;
        }
        counter++;                         // CORRECTION : juste après le scanf
        if (input > target) printf("Trop grand !\n");
        else if (input < target) printf("Trop petit !\n");
        else printf("Bingo ! Trouve en %d essai(s).\n", counter);
    }
    return 0;
}
