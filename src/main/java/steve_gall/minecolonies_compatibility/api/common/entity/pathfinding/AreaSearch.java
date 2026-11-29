package steve_gall.minecolonies_compatibility.api.common.entity.pathfinding;

import java.util.ArrayList;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.CompletionException;
import java.util.function.BooleanSupplier;
import java.util.function.Consumer;
import java.util.function.Supplier;

import org.jetbrains.annotations.NotNull;
import org.jetbrains.annotations.Nullable;

import com.minecolonies.core.entity.pathfinding.ChunkCache;
import com.minecolonies.core.entity.pathfinding.Pathfinding;

import net.minecraft.core.BlockPos;
import net.minecraft.world.level.Level;
import net.minecraft.world.level.LevelReader;
import net.minecraft.world.level.block.state.BlockState;
import net.minecraft.world.level.levelgen.structure.BoundingBox;
import steve_gall.minecolonies_compatibility.core.common.MineColoniesCompatibility;

public final class AreaSearch
{
	private SearchTask task;

	public boolean request(@NotNull Supplier<@Nullable SearchTask> start, @NotNull Consumer<Iterable<BlockPos>> apply)
	{
		if (this.task == null)
		{
			this.task = start.get();
			return this.task != null;
		}

		if (!this.task.done().getAsBoolean())
		{
			return true;
		}

		try
		{
			apply.accept(this.task.positions().get());
		}
		catch (CompletionException error)
		{
			MineColoniesCompatibility.LOGGER.warn("Failed to search for working blocks", error.getCause());
		}
		finally
		{
			this.task = null;
		}

		return false;
	}

	public void cancel()
	{
		if (this.task != null)
		{
			this.task.cancel().run();
			this.task = null;
		}

	}

	public record SearchTask(@NotNull BooleanSupplier done, @NotNull Supplier<? extends Iterable<BlockPos>> positions, @NotNull Runnable cancel)
	{

	}

	@NotNull
	public static SearchTask startAsyncSearch(@NotNull Supplier<? extends Iterable<BlockPos>> search)
	{
		var result = CompletableFuture.supplyAsync(search, Pathfinding.getExecutor());
		return new SearchTask(result::isDone, result::join, () -> result.cancel(false));
	}

	@NotNull
	public static SearchTask startCorners(@NotNull Level level, @NotNull BlockPos firstCorner, @NotNull BlockPos secondCorner, @NotNull SearchPredicate predicate)
	{
		var bounds = BoundingBox.fromCorners(firstCorner, secondCorner);
		var min = new BlockPos(bounds.minX(), bounds.minY(), bounds.minZ());
		var max = new BlockPos(bounds.maxX(), bounds.maxY(), bounds.maxZ());
		var cache = new ChunkCache(level, min, max, 0, level.dimensionType());

		return startAsyncSearch(() ->
		{
			var positions = new ArrayList<BlockPos>();

			for (var pos : BlockPos.betweenClosed(min, max))
			{
				if (predicate.test(cache, pos, cache.getBlockState(pos)))
				{
					positions.add(pos.immutable());
				}

			}

			return positions;
		});
	}

	@FunctionalInterface
	public static interface SearchPredicate
	{
		boolean test(@NotNull LevelReader level, @NotNull BlockPos pos, @NotNull BlockState state);
	}

}
